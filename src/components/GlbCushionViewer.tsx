import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface GlbViewerMeta {
  hasAnimations: boolean;
  meshCount: number;
}

interface GlbCushionViewerProps {
  modelBuffer: ArrayBuffer;
  resetSignal: number;
  isAnimating: boolean;
  onMetaLoaded?: (meta: GlbViewerMeta) => void;
  onError?: (message: string) => void;
}

interface CachedParsedModel {
  root: THREE.Object3D;
  animations: THREE.AnimationClip[];
  hasAnimations: boolean;
  meshCount: number;
  triangleCount: number;
  idleDpr: number;
  shadowScale: number;
  shadowY: number;
}

function detectSoftwareWebGL(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) return true;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (!dbg) return false;
    const gpu = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48,
    );
    grad.addColorStop(0, 'rgba(24, 32, 40, 0.36)');
    grad.addColorStop(0.5, 'rgba(24, 32, 40, 0.14)');
    grad.addColorStop(1, 'rgba(24, 32, 40, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function downscaleTextureIfNeeded(texture: THREE.Texture, maxSize: number): void {
  const img = texture.image as
    | { width?: number; height?: number; close?: () => void }
    | undefined;
  if (!img || typeof img.width !== 'number' || typeof img.height !== 'number') return;
  const w = img.width;
  const h = img.height;
  if (w <= maxSize && h <= maxSize) return;

  const scale = maxSize / Math.max(w, h);
  const targetW = Math.max(1, Math.round(w * scale));
  const targetH = Math.max(1, Math.round(h * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.drawImage(img as CanvasImageSource, 0, 0, targetW, targetH);
  if (typeof img.close === 'function') {
    img.close();
  }
  texture.image = canvas;
  texture.anisotropy = 1;
  texture.needsUpdate = true;
}

function countGeometryTriangles(geometry: THREE.BufferGeometry): number {
  if (geometry.index) {
    return geometry.index.count / 3;
  }
  const pos = geometry.attributes.position;
  return pos ? pos.count / 3 : 0;
}

function disposeObject3D(root: THREE.Object3D) {
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of materials) {
        for (const value of Object.values(mat)) {
          if (value && typeof value === 'object' && 'isTexture' in value && value.isTexture) {
            (value as THREE.Texture).dispose();
          }
        }
        mat.dispose();
      }
    }
  });
}

const DEFAULT_CAMERA_POS = new THREE.Vector3(2.15, 1.55, 3.15);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

export default function GlbCushionViewer({
  modelBuffer,
  resetSignal,
  isAnimating,
  onMetaLoaded,
  onError,
}: GlbCushionViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const setActiveBufferRef = useRef<((buffer: ArrayBuffer) => void) | null>(null);
  const animatingRef = useRef(isAnimating);
  const onMetaLoadedRef = useRef(onMetaLoaded);
  const onErrorRef = useRef(onError);

  animatingRef.current = isAnimating;
  onMetaLoadedRef.current = onMetaLoaded;
  onErrorRef.current = onError;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = Math.max(container.clientWidth, 280);
    const height = Math.max(container.clientHeight, 260);
    const baseDpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    let idleDpr = baseDpr;
    let triangleCount = 0;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.82;
    renderer.shadowMap.enabled = false;
    renderer.setPixelRatio(idleDpr);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.38;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 100);
    camera.position.copy(DEFAULT_CAMERA_POS);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.12;
    controls.enablePan = false;
    controls.minDistance = 1.5;
    controls.maxDistance = 6.5;
    controls.maxPolarAngle = Math.PI * 0.88;
    controls.update();
    controlsRef.current = controls;

    // Sculpted high-contrast studio lighting for light/pastel cosmetic compacts
    const hemiLight = new THREE.HemisphereLight(0xdce8f4, 0x3b4958, 0.32);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffcf8, 1.45);
    keyLight.position.set(4.2, 5.4, 2.8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x89b0d0, 1.1);
    rimLight.position.set(-4.0, 2.2, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.15);
    fillLight.position.set(-1.5, 0.6, 4.0);
    scene.add(fillLight);

    // Lightweight baked radial contact shadow (zero extra scene draw passes)
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(2.8, 2.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.6;
    scene.add(shadowPlane);

    const modelCache = new Map<ArrayBuffer, CachedParsedModel>();
    let activeModel: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    let hasAnimations = false;
    let loadSeq = 0;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let isDisposed = false;
    let isVisible = true;
    let isUserInteracting = false;
    const clock = new THREE.Clock();
    const prevCamPos = new THREE.Vector3().copy(camera.position);

    const afterDraw = (cb: () => void) => {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (isDisposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const requestRender = () => {
      if (isDisposed || !isVisible || document.hidden) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        if (isDisposed || !isVisible || document.hidden) {
          renderBusy = false;
          return;
        }
        renderDirty = false;

        const delta = Math.min(clock.getDelta(), 0.05);
        let keepLooping = false;

        if (mixer && hasAnimations && animatingRef.current) {
          mixer.update(delta);
          keepLooping = true;
        }

        if (controls.enableDamping) {
          prevCamPos.copy(camera.position);
          const damped = controls.update();
          const moved = prevCamPos.distanceToSquared(camera.position) > 1e-7;
          if (damped && (moved || isUserInteracting)) {
            keepLooping = true;
          }
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!isDisposed && isVisible && !document.hidden && (renderDirty || keepLooping)) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    };
    requestRenderRef.current = requestRender;

    const handleControlsStart = () => {
      isUserInteracting = true;
      if (!isSoftwareGl && triangleCount > 35_000 && idleDpr > 1) {
        renderer.setPixelRatio(1);
      }
      requestRender();
    };

    const handleControlsEnd = () => {
      isUserInteracting = false;
      if (!isSoftwareGl && renderer.getPixelRatio() !== idleDpr) {
        renderer.setPixelRatio(idleDpr);
      }
      requestRender();
    };

    const handleControlsChange = () => {
      requestRender();
    };

    controls.addEventListener('start', handleControlsStart);
    controls.addEventListener('end', handleControlsEnd);
    controls.addEventListener('change', handleControlsChange);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        isVisible = nextVisible;
        if (nextVisible) {
          clock.getDelta();
          requestRender();
        }
      },
      { threshold: 0.01 },
    );
    visibilityObserver.observe(container);

    const handleDocumentVisibility = () => {
      if (!document.hidden && isVisible) {
        clock.getDelta();
        requestRender();
      }
    };
    document.addEventListener('visibilitychange', handleDocumentVisibility);

    const resizeObserver = new ResizeObserver((entries) => {
      if (isDisposed) return;
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 200);
        const h = Math.max(entry.contentRect.height, 200);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);
    gltfLoader.setMeshoptDecoder(MeshoptDecoder);

    const mountCachedModel = (entry: CachedParsedModel) => {
      if (mixer) {
        mixer.stopAllAction();
        mixer = null;
      }
      if (activeModel) {
        scene.remove(activeModel);
      }

      activeModel = entry.root;
      triangleCount = entry.triangleCount;
      idleDpr = entry.idleDpr;
      hasAnimations = entry.hasAnimations;

      controls.enableDamping = !isSoftwareGl && entry.triangleCount <= 220_000;
      renderer.setPixelRatio(idleDpr);

      shadowPlane.scale.set(entry.shadowScale, entry.shadowScale, 1);
      shadowPlane.position.y = entry.shadowY;

      scene.add(entry.root);

      if (entry.hasAnimations) {
        mixer = new THREE.AnimationMixer(entry.root);
        for (const clip of entry.animations) {
          mixer.clipAction(clip).play();
        }
      }

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      onMetaLoadedRef.current?.({
        hasAnimations: entry.hasAnimations,
        meshCount: entry.meshCount,
      });

      clock.getDelta();
      requestRender();
    };

    const loadBufferIntoScene = (buffer: ArrayBuffer) => {
      const seq = ++loadSeq;
      const cached = modelCache.get(buffer);
      if (cached) {
        mountCachedModel(cached);
        return;
      }

      gltfLoader.parse(
        buffer,
        '',
        (gltf) => {
          if (isDisposed) {
            disposeObject3D(gltf.scene);
            return;
          }

          const root = gltf.scene;
          const box = new THREE.Box3().setFromObject(root);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);

          const maxDim = Math.max(size.x, size.y, size.z, 0.001);
          const targetExtent = 2.15;
          const scale = targetExtent / maxDim;

          root.scale.setScalar(scale);
          root.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
          root.updateMatrixWorld(true);

          const scaledBox = new THREE.Box3().setFromObject(root);
          const scaledSize = new THREE.Vector3();
          scaledBox.getSize(scaledSize);
          const footprint = Math.max(scaledSize.x, scaledSize.z, 1.4) * 1.45;
          const shadowScale = footprint / 2.8;
          const shadowY = scaledBox.min.y - 0.015;

          let meshCount = 0;
          let totalTris = 0;
          const seenMaterials = new Set<THREE.Material>();

          root.traverse((obj) => {
            const mesh = obj as THREE.Mesh;
            if (mesh.isMesh) {
              meshCount += 1;
              if (mesh.geometry) {
                totalTris += countGeometryTriangles(mesh.geometry);
              }
              const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
              for (const mat of mats) {
                if (mat) seenMaterials.add(mat);
              }
            }
          });

          const modelHasAnimations = Boolean(gltf.animations && gltf.animations.length > 0);
          let computedIdleDpr = baseDpr;
          if (isSoftwareGl || totalTris > 150_000) {
            computedIdleDpr = 1;
          } else if (totalTris > 60_000) {
            computedIdleDpr = Math.min(window.devicePixelRatio || 1, 1.25);
          }

          const seenTextures = new Set<THREE.Texture>();
          const maxColorTex = totalTris > 100_000 ? 768 : 1024;
          const maxDataTex = 512;

          for (const mat of seenMaterials) {
            const stdMat = mat as THREE.MeshStandardMaterial & THREE.MeshPhysicalMaterial;

            if (
              typeof stdMat.transmission === 'number' &&
              stdMat.transmission > 0 &&
              (isSoftwareGl || totalTris > 25_000)
            ) {
              stdMat.transmission = 0;
              stdMat.transparent = true;
              stdMat.opacity = Math.min(stdMat.opacity || 1, 0.38);
              stdMat.needsUpdate = true;
            }

            if (stdMat.map && !seenTextures.has(stdMat.map)) {
              seenTextures.add(stdMat.map);
              downscaleTextureIfNeeded(stdMat.map, maxColorTex);
            }
            if (stdMat.emissiveMap && !seenTextures.has(stdMat.emissiveMap)) {
              seenTextures.add(stdMat.emissiveMap);
              downscaleTextureIfNeeded(stdMat.emissiveMap, maxColorTex);
            }

            const dataMaps = [
              stdMat.normalMap,
              stdMat.roughnessMap,
              stdMat.metalnessMap,
              stdMat.aoMap,
              stdMat.bumpMap,
            ];
            for (const dMap of dataMaps) {
              if (dMap && !seenTextures.has(dMap)) {
                seenTextures.add(dMap);
                downscaleTextureIfNeeded(dMap, maxDataTex);
              }
            }
          }

          if (!modelHasAnimations) {
            root.traverse((obj) => {
              obj.updateMatrix();
              obj.matrixAutoUpdate = false;
            });
          }

          const entry: CachedParsedModel = {
            root,
            animations: gltf.animations || [],
            hasAnimations: modelHasAnimations,
            meshCount,
            triangleCount: totalTris,
            idleDpr: computedIdleDpr,
            shadowScale,
            shadowY,
          };
          modelCache.set(buffer, entry);

          if (seq === loadSeq) {
            mountCachedModel(entry);
          }
        },
        (err) => {
          if (isDisposed || seq !== loadSeq) return;
          console.error('GLB parse failed:', err);
          onErrorRef.current?.('GLB 파일을 읽지 못했습니다.');
        },
      );
    };

    setActiveBufferRef.current = loadBufferIntoScene;
    requestRender();

    return () => {
      isDisposed = true;
      setActiveBufferRef.current = null;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', handleDocumentVisibility);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlsStart);
      controls.removeEventListener('end', handleControlsEnd);
      controls.removeEventListener('change', handleControlsChange);
      controls.dispose();
      dracoLoader.dispose();
      if (mixer) {
        mixer.stopAllAction();
      }
      if (activeModel) {
        scene.remove(activeModel);
      }
      for (const entry of modelCache.values()) {
        disposeObject3D(entry.root);
      }
      modelCache.clear();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      controlsRef.current = null;
      cameraRef.current = null;
      requestRenderRef.current = null;
    };
  }, []);

  useEffect(() => {
    setActiveBufferRef.current?.(modelBuffer);
  }, [modelBuffer]);

  useEffect(() => {
    if (resetSignal === 0) return;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    camera.position.copy(DEFAULT_CAMERA_POS);
    controls.target.copy(DEFAULT_TARGET);
    controls.update();
    requestRenderRef.current?.();
  }, [resetSignal]);

  useEffect(() => {
    requestRenderRef.current?.();
  }, [isAnimating]);

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => e.stopPropagation()}
      className="w-full h-[250px] sm:h-[330px] relative cursor-grab active:cursor-grabbing"
    />
  );
}
