import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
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

function detectSoftwareWebGL(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) return true;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (!dbg) return false;
    const renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
  } catch {
    return false;
  }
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

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    if (!isSoftwareGl) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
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
    scene.environmentIntensity = 0.85;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 100);
    camera.position.copy(DEFAULT_CAMERA_POS);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 1.5;
    controls.maxDistance = 6.5;
    controls.maxPolarAngle = Math.PI * 0.88;
    controls.update();
    controlsRef.current = controls;

    // Studio three-point lighting suited for porcelain & satin cosmetic compact
    const hemiLight = new THREE.HemisphereLight(0xf6faff, 0xc7d7e6, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(3.4, 5.2, 4.1);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 16;
      keyLight.shadow.camera.left = -2.2;
      keyLight.shadow.camera.right = 2.2;
      keyLight.shadow.camera.top = 2.2;
      keyLight.shadow.camera.bottom = -2.2;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd2e6f9, 0.95);
    rimLight.position.set(-3.5, 2.4, -3.6);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
    fillLight.position.set(0, 0.8, 4.4);
    scene.add(fillLight);

    // Grounded subtle contact shadow receiver on transparent canvas
    const shadowGeo = new THREE.PlaneGeometry(6, 6);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.12 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.6;
    shadowPlane.receiveShadow = !isSoftwareGl;
    scene.add(shadowPlane);

    let loadedModel: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    let rafId = 0;
    let isDisposed = false;
    let needsRender = true;
    const clock = new THREE.Clock();

    const drawFrame = () => {
      rafId = 0;
      if (isDisposed) return;

      const delta = clock.getDelta();
      let keepLooping = false;

      if (mixer && animatingRef.current) {
        mixer.update(delta);
        keepLooping = true;
      }

      if (controls.enableDamping) {
        const damped = controls.update();
        if (damped) keepLooping = true;
      }

      renderer.render(scene, camera);

      if (keepLooping || needsRender) {
        needsRender = false;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const requestRender = () => {
      if (isDisposed) return;
      needsRender = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };
    requestRenderRef.current = requestRender;

    const handleControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('change', handleControlsChange);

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

    // Clone buffer because GLTFLoader.parse may detach/consume buffers in some paths
    const safeBuffer = modelBuffer.slice(0);
    gltfLoader.parse(
      safeBuffer,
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

        const scaledBox = new THREE.Box3().setFromObject(root);
        shadowPlane.position.y = scaledBox.min.y - 0.015;

        let meshCount = 0;
        const maxAniso = isSoftwareGl ? 1 : Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
        root.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh) {
            meshCount += 1;
            if (!isSoftwareGl) {
              mesh.castShadow = true;
              mesh.receiveShadow = true;
            }
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const mat of mats) {
              if (!mat) continue;
              const map = (mat as THREE.MeshStandardMaterial).map;
              if (map) {
                map.anisotropy = maxAniso;
              }
            }
          }
        });

        loadedModel = root;
        scene.add(root);

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(root);
          for (const clip of gltf.animations) {
            const action = mixer.clipAction(clip);
            action.play();
          }
        }

        onMetaLoadedRef.current?.({
          hasAnimations: Boolean(gltf.animations && gltf.animations.length > 0),
          meshCount,
        });

        requestRender();
      },
      (err) => {
        if (isDisposed) return;
        console.error('GLB parse failed:', err);
        onErrorRef.current?.('GLB 파일을 읽지 못했습니다. 손상되지 않은 .glb / .gltf 바이너리 파일인지 확인해 주세요.');
      },
    );

    requestRender();

    return () => {
      isDisposed = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      resizeObserver.disconnect();
      controls.removeEventListener('change', handleControlsChange);
      controls.dispose();
      dracoLoader.dispose();
      if (mixer) {
        mixer.stopAllAction();
      }
      if (loadedModel) {
        scene.remove(loadedModel);
        disposeObject3D(loadedModel);
      }
      shadowGeo.dispose();
      shadowMat.dispose();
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
