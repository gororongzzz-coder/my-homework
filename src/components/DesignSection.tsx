import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import type { ShadeOption } from '../data/productData';
import GlbCushionViewer, { type GlbViewerMeta } from './GlbCushionViewer';
import { CountUp, Reveal } from './MotionPrimitives';

interface DesignSectionProps {
  selectedShade: ShadeOption;
}

const GLB_MAGIC_LE = 0x46546c67; // 'glTF'

function isValidGlbOrGltfBuffer(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 12) return false;
  const view = new DataView(buffer);
  if (view.getUint32(0, true) === GLB_MAGIC_LE) {
    return true;
  }
  const head = new TextDecoder().decode(buffer.slice(0, 64)).trimStart();
  return head.startsWith('{') && !head.toLowerCase().startsWith('<!doctype') && !head.startsWith('<html');
}

async function fetchGlbBuffer(url: string, signal: AbortSignal): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(url, { cache: 'no-cache', signal });
    if (!res.ok) return null;
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('text/html')) return null;
    const buffer = await res.arrayBuffer();
    return isValidGlbOrGltfBuffer(buffer) ? buffer : null;
  } catch {
    return null;
  }
}

export default function DesignSection({ selectedShade }: DesignSectionProps) {
  const [compactOpen, setCompactOpen] = useState(false);
  const [showDimGuide, setShowDimGuide] = useState(true);
  const [tilt, setTilt] = useState({ x: -10, y: 14 });
  const [isDragging, setIsDragging] = useState(false);

  const [closedGlbBuffer, setClosedGlbBuffer] = useState<ArrayBuffer | null>(null);
  const [openGlbBuffer, setOpenGlbBuffer] = useState<ArrayBuffer | null>(null);
  const [glbMeta, setGlbMeta] = useState<GlbViewerMeta | null>(null);
  const [glbResetSignal, setGlbResetSignal] = useState(0);
  const [isGlbAnimating, setIsGlbAnimating] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeGlbBuffer = compactOpen ? openGlbBuffer : closedGlbBuffer;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let active = true;
    let startedFetch = false;
    const controller = new AbortController();

    const startLoad = async () => {
      if (startedFetch || !active) return;
      startedFetch = true;
      const base = `${import.meta.env.BASE_URL}models/`;

      const [closedSpecific, openBuf] = await Promise.all([
        fetchGlbBuffer(`${base}cushion-closed.glb`, controller.signal),
        fetchGlbBuffer(`${base}cushion-open.glb`, controller.signal),
      ]);

      const closedBuf =
        closedSpecific ?? (await fetchGlbBuffer(`${base}cushion.glb`, controller.signal));

      if (!active) return;
      if (closedBuf) setClosedGlbBuffer(closedBuf);
      if (openBuf) setOpenGlbBuffer(openBuf);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void startLoad();
        }
      },
      { rootMargin: '500px 0px' },
    );
    observer.observe(section);

    return () => {
      active = false;
      observer.disconnect();
      controller.abort();
    };
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || activeGlbBuffer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 34;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * -28;
    setTilt({
      x: Math.max(-24, Math.min(24, ny)),
      y: Math.max(-32, Math.min(32, nx)),
    });
  };

  return (
    <section ref={sectionRef} id="design" className="py-12 lg:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <Reveal className="mb-7 sm:mb-10">
        <span className="text-xs font-mono tracking-wider text-silksky">
          02. Super Sleek Design
        </span>
        <h2 className="text-2xl sm:text-4xl font-bold text-deepslate tracking-tight mt-1.5 leading-snug text-balance">
          13g 본품은 그대로, 자사 최슬림
          <br />
          <span className="font-serif italic font-normal text-silksky">21mm Super Sleek Fit</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Interactive 3D Viewport */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex flex-wrap items-center justify-between border border-b-0 border-coolsky bg-white/90 px-3 sm:px-4 py-2 gap-2">
            <span className="text-[11px] font-semibold px-2.5 py-1 bg-deepslate text-white tracking-wide whitespace-nowrap">
              3D 뷰
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsDragging(false);
                  setCompactOpen((prev) => !prev);
                }}
                className="text-[11px] font-semibold px-2.5 py-1.5 border border-deepslate bg-white text-deepslate hover:bg-deepslate hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {compactOpen ? '닫기' : '열기'}
              </button>
              {activeGlbBuffer && glbMeta?.hasAnimations && (
                <button
                  type="button"
                  onClick={() => setIsGlbAnimating((prev) => !prev)}
                  className="text-[11px] font-semibold px-2.5 py-1.5 border border-deepslate bg-white text-deepslate hover:bg-deepslate hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isGlbAnimating ? '모션 정지' : '모션 재생'}
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowDimGuide((prev) => !prev)}
                className={`text-[11px] font-semibold px-2.5 py-1.5 border transition-colors cursor-pointer whitespace-nowrap ${
                  showDimGuide
                    ? 'border-deepslate bg-icymist text-deepslate'
                    : 'border-coolsky bg-white text-coolgray hover:border-deepslate hover:text-deepslate'
                }`}
              >
                치수선 {showDimGuide ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div
            onPointerDown={() => !activeGlbBuffer && setIsDragging(true)}
            onPointerUp={() => setIsDragging(false)}
            onPointerLeave={() => setIsDragging(false)}
            onPointerMove={handlePointerMove}
            className={`viewport-grid-surface flex-1 min-h-[290px] sm:min-h-[410px] flex flex-col items-center justify-center p-5 sm:p-8 text-center relative select-none overflow-hidden transition-colors ${
              !activeGlbBuffer ? 'cursor-grab active:cursor-grabbing' : '!bg-[#DCEAF6]/75'
            }`}
          >
            <div
              className={`pointer-events-none absolute inset-3 sm:inset-5 flex flex-col justify-between p-1 transition-opacity duration-200 ${
                showDimGuide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-deepslate tabular-nums">
                <span className="bg-white/95 px-2 py-0.5 border border-coolsky">78Φ</span>
                <span className="bg-white/95 px-2 py-0.5 border border-coolsky">21mm</span>
              </div>
              <div className="hidden sm:flex items-center justify-between text-[10px] font-mono text-silksky tabular-nums">
                <span>SHADE: {selectedShade.name}</span>
                <span>13g FULL CAPACITY</span>
              </div>
            </div>

            {activeGlbBuffer ? (
                <div className="z-10 my-auto flex flex-col items-center justify-center w-full pt-3 sm:pt-0">
                  <GlbCushionViewer
                    modelBuffer={activeGlbBuffer}
                    resetSignal={glbResetSignal}
                    isAnimating={isGlbAnimating}
                    onMetaLoaded={(meta) => setGlbMeta(meta)}
                    onError={() => {
                      if (compactOpen) {
                        setOpenGlbBuffer(null);
                      } else {
                        setClosedGlbBuffer(null);
                      }
                    }}
                  />

                  <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
                    <p className="text-[11px] sm:text-xs text-coolgray">
                      드래그 360° 회전 · 스크롤 확대
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setGlbResetSignal((prev) => prev + 1);
                      }}
                      className="px-2 py-0.5 text-[10px] font-mono border border-coolsky bg-white text-coolgray hover:border-deepslate hover:text-deepslate cursor-pointer whitespace-nowrap"
                    >
                      RESET
                    </button>
                  </div>
                </div>
              ) : (
                <div className="z-10 my-auto flex flex-col items-center justify-center w-full pt-4 sm:pt-0" style={{ perspective: '900px' }}>
                  <div
                    className="transition-transform duration-150 ease-out"
                    style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
                  >
                    {!compactOpen ? (
                      <svg viewBox="0 0 320 250" className="w-52 h-40 sm:w-72 sm:h-56 drop-shadow-[0_18px_24px_rgba(24,32,40,0.14)]">
                        <defs>
                          <linearGradient id="designCompactTop" x1="15%" y1="10%" x2="85%" y2="90%">
                            <stop offset="0%" stopColor="#FFFFFF" />
                            <stop offset="48%" stopColor="#EEF5FB" />
                            <stop offset="82%" stopColor="#DCEAF6" />
                            <stop offset="100%" stopColor="#C4D8EA" />
                          </linearGradient>
                          <linearGradient id="designCompactSide" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#A9C3D8" />
                            <stop offset="50%" stopColor="#E6F0F8" />
                            <stop offset="100%" stopColor="#8AA8C2" />
                          </linearGradient>
                        </defs>

                        <ellipse cx="160" cy="142" rx="112" ry="70" fill="url(#designCompactSide)" stroke="#89B0D0" strokeWidth="1" />
                        <path d="M48,122 L48,142 A112,70 0 0,0 272,142 L272,122 Z" fill="url(#designCompactSide)" />
                        <rect x="143" y="194" width="34" height="7" rx="1" fill="#FFFFFF" stroke="#89B0D0" strokeWidth="0.9" />

                        <ellipse cx="160" cy="120" rx="112" ry="70" fill="url(#designCompactTop)" stroke="#89B0D0" strokeWidth="1.2" />
                        <path d="M68,123 C106,94 156,142 252,112" fill="none" stroke="rgba(137,176,208,0.35)" strokeWidth="1.2" />

                        <text
                          x="160"
                          y="126"
                          textAnchor="middle"
                          fill="#182028"
                          fontSize="20"
                          fontWeight="600"
                          letterSpacing="2.5"
                        >
                          espoir
                        </text>
                        <text
                          x="160"
                          y="142"
                          textAnchor="middle"
                          fill="#5B6977"
                          fontSize="7"
                          letterSpacing="2.2"
                        >
                          SILK SKIN LAYER · 21MM
                        </text>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 320 270" className="w-52 h-44 sm:w-72 sm:h-60 drop-shadow-[0_18px_24px_rgba(24,32,40,0.14)]">
                        <defs>
                          <linearGradient id="designMirrorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#F7FAFD" />
                            <stop offset="48%" stopColor="#DCEAF6" />
                            <stop offset="100%" stopColor="#FFFFFF" />
                          </linearGradient>
                          <pattern id="designSilkMesh" width="8" height="8" patternUnits="userSpaceOnUse">
                            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="0.7" />
                          </pattern>
                        </defs>

                        <ellipse cx="160" cy="72" rx="92" ry="50" fill="#EEF5FB" stroke="#89B0D0" strokeWidth="1.2" />
                        <ellipse cx="160" cy="72" rx="82" ry="42" fill="url(#designMirrorGrad)" stroke="#89B0D0" strokeWidth="0.8" />
                        <path d="M108,50 L144,96 M122,46 L158,92" stroke="rgba(255,255,255,0.75)" strokeWidth="2.2" />

                        <rect x="138" y="119" width="44" height="6" fill="#B5CCE0" />

                        <ellipse cx="160" cy="186" rx="102" ry="60" fill="#E4EFF8" stroke="#89B0D0" strokeWidth="1.2" />
                        <ellipse cx="160" cy="182" rx="94" ry="54" fill="#FFFFFF" stroke="#DCEAF6" strokeWidth="1" />

                        <ellipse cx="160" cy="182" rx="74" ry="42" fill={selectedShade.hex} stroke={selectedShade.dark} strokeWidth="1.2" />
                        <ellipse cx="160" cy="182" rx="74" ry="42" fill="url(#designSilkMesh)" />

                        <ellipse cx="216" cy="190" rx="34" ry="21" fill="#EEF5FB" stroke="#89B0D0" strokeWidth="1" />
                        <path d="M196,190 L236,190" stroke="#89B0D0" strokeWidth="2.5" strokeLinecap="square" />
                      </svg>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 mt-3">
                    <p className="text-[11px] sm:text-xs text-coolgray">드래그로 3D 회전</p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setTilt({ x: -10, y: 14 });
                      }}
                      className="px-2 py-0.5 text-[10px] font-mono border border-coolsky bg-white text-coolgray hover:border-deepslate hover:text-deepslate cursor-pointer whitespace-nowrap"
                    >
                      RESET
                    </button>
                  </div>
                </div>
              )}
          </div>
        </div>

        {/* Right: Clean Architectural List (No cluttered 4-box grid) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="divide-y divide-coolsky border-y border-coolsky">
            <div className="py-5 flex items-baseline justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-deepslate">21mm 초슬림 두께</h3>
                <p className="text-xs sm:text-sm text-coolgray mt-1">
                  본품 13g 용량은 유지하면서 자사 쿠션 중 가장 얇게 설계했습니다.
                </p>
              </div>
              <span className="font-serif text-2xl sm:text-3xl font-semibold text-deepslate shrink-0 tabular-nums">
                <CountUp end={21} suffix="mm" />
              </span>
            </div>

            <div className="py-5 flex items-baseline justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-deepslate">78Φ 컴팩트 그립 &amp; 논슬립</h3>
                <p className="text-xs sm:text-sm text-coolgray mt-1">
                  한 손에 감기는 비율과 미끄러짐 없는 측면 오픈 디테일을 적용했습니다.
                </p>
              </div>
              <span className="font-serif text-2xl sm:text-3xl font-semibold text-deepslate shrink-0 tabular-nums">
                <CountUp end={78} suffix="Φ" />
              </span>
            </div>
          </div>

          {/* Separate BE Refill Compatibility Strip (Unbundled from dimensions) */}
          <div className="bg-icymist/70 border border-coolsky p-5">
            <p className="text-sm font-bold text-deepslate">기존 BE 쿠션 리필 100% 호환</p>
            <p className="text-xs sm:text-sm text-coolgray mt-1">
              실크 스킨 · 비벨벳 · 비글로우 용기 간 리필을 자유롭게 교체해 사용할 수 있습니다.
            </p>
          </div>

          <p className="text-[11px] text-subtlegray tabular-nums">
            *패키지 디자인 특허 출원 10-2026-0009640 · 26.01 자사 운영 쿠션 기준
          </p>
        </div>
      </div>
    </section>
  );
}
