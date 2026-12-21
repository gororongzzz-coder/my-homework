import { useRef, useState } from 'react';
import { SHADES, type ShadeOption } from '../data/productData';
import { Reveal } from './MotionPrimitives';

interface ColorSectionProps {
  selectedShade: ShadeOption;
  onSelectShade: (id: string) => void;
}

const SKIN_TONE_STRIPS = [
  { label: '13호 피부톤', skinHex: '#F6E4D8' },
  { label: '21호 피부톤', skinHex: '#ECCBB5' },
  { label: '23호 피부톤', skinHex: '#DCAD8D' },
];

function CreamSmearSwatch({
  gradId,
  shade,
  className = 'w-full h-full',
}: {
  gradId: string;
  shade: ShadeOption;
  className?: string;
}) {
  return (
    <svg viewBox="20 34 282 138" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={shade.light} />
          <stop offset="55%" stopColor={shade.hex} />
          <stop offset="100%" stopColor={shade.dark} />
        </linearGradient>
      </defs>
      <path
        d="M30,126 C42,64 112,34 192,42 C248,48 290,74 294,102 C296,128 240,158 166,162 C102,165 22,172 30,126 Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M72,96 C108,68 176,58 236,72"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function ColorSection({ selectedShade, onSelectShade }: ColorSectionProps) {
  const [compareView, setCompareView] = useState<'swatch' | 'arm' | 'face'>('swatch');
  const swatchCompareRef = useRef<HTMLDivElement | null>(null);

  const handleViewPeachOolong = () => {
    onSelectShade('20.5');
    setCompareView('swatch');
    swatchCompareRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="color" className="py-12 lg:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <Reveal className="mb-7 sm:mb-8">
        <span className="text-xs font-mono tracking-wider text-silksky">
          04. AP GRID · 7 Shades
        </span>
        <h2 className="text-2xl sm:text-4xl font-bold text-deepslate tracking-tight mt-1.5 leading-snug text-balance">
          내 피부 톤에 경계 없이 스미는
          <br />
          <span className="font-serif italic font-normal text-silksky">AP GRID 7 Shades</span>
        </h2>
        <p className="text-xs sm:text-sm text-coolgray mt-2 leading-relaxed">
          명확한 컬러 측색 데이터를 기반으로 13호부터 25호까지 한국인 피부 톤에 맞춰 촘촘하게 설계된 7가지 쉐이드입니다.
        </p>
      </Reveal>

      {/* Flexible wrap on mobile/tablet (no broken borders or orphan grid cell) -> 7-col bar on desktop */}
      <div
        role="radiogroup"
        aria-label="쉐이드 파인더 선택"
        className="flex flex-wrap gap-2 lg:grid lg:grid-cols-7 lg:gap-2 mb-6 sm:mb-8"
      >
        {SHADES.map((shade) => {
          const isActive = shade.id === selectedShade.id;
          return (
            <button
              key={shade.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onSelectShade(shade.id)}
              className={`h-11 px-3 border border-coolsky text-left inline-flex items-center gap-2 transition-colors cursor-pointer lg:w-full ${
                isActive
                  ? 'bg-deepslate text-white border-deepslate'
                  : 'bg-white text-coolgray hover:bg-porcelain hover:text-deepslate'
              }`}
            >
              <span className="w-6 h-4 shrink-0 inline-flex items-center justify-center drop-shadow-[0_1px_1px_rgba(24,32,40,0.2)]">
                <CreamSmearSwatch
                  gradId={`smear-btn-${shade.id.replace('.', '-')}`}
                  shade={shade}
                />
              </span>
              <span className="text-xs font-semibold whitespace-nowrap">{shade.name}</span>
            </button>
          );
        })}
      </div>

      <Reveal delayMs={90} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Skin Tone & Real Swatch Photography Comparison Panel */}
        <div
          ref={swatchCompareRef}
          className="lg:col-span-7 flex flex-col border border-coolsky bg-white overflow-hidden min-w-0 scroll-mt-24"
        >
          {/* Compact Top Mode Switcher */}
          <div className="px-3 sm:px-4 py-2.5 border-b border-coolsky bg-porcelain flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-coolgray">발색 비교 뷰</span>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="발색 비교 방식">
              {[
                { key: 'swatch' as const, label: '피부톤 스와치' },
                { key: 'arm' as const, label: '팔목 실사 컷' },
                { key: 'face' as const, label: '페이스 실사 컷' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={compareView === tab.key}
                  onClick={() => setCompareView(tab.key)}
                  className={`px-2.5 py-1 text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    compareView === tab.key
                      ? 'border-deepslate bg-deepslate text-white'
                      : 'border-coolsky bg-white text-coolgray hover:border-deepslate hover:text-deepslate'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {compareView === 'swatch' && (
            <div className="grid grid-cols-3 flex-1 min-w-0">
              {SKIN_TONE_STRIPS.map((strip, idx) => (
                <div
                  key={strip.label}
                  className={`flex flex-col min-w-0 ${idx < SKIN_TONE_STRIPS.length - 1 ? 'border-r border-coolsky' : ''}`}
                >
                  <div
                    className="h-28 sm:h-40 lg:h-auto lg:min-h-[210px] lg:flex-1 flex items-center justify-center px-2 group"
                    style={{ backgroundColor: strip.skinHex }}
                  >
                    <div
                      className="w-14 h-9 sm:w-20 sm:h-12 border border-white/60 shadow-sm transition-all duration-300 group-hover:scale-105"
                      style={{ backgroundColor: selectedShade.hex }}
                    />
                  </div>
                  <div className="bg-white py-2.5 px-1 text-center border-t border-coolsky text-[11px] sm:text-xs font-semibold text-deepslate whitespace-nowrap">
                    {strip.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {compareView === 'arm' && (
            <div className="flex flex-col flex-1 bg-[#EAECEF]">
              <div className="relative flex-1 flex items-center justify-center overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}assets/color/arm_swatches.jpg`}
                  alt="13호, 21호, 23호 피부톤별 7가지 실크 스킨 레이어 쿠션 팔목 발색 비교"
                  className="w-full h-full max-h-[340px] object-contain block"
                />
              </div>
              <div className="grid grid-cols-3 border-t border-coolsky bg-white text-center text-[11px] sm:text-xs font-semibold text-deepslate py-2.5 divide-x divide-coolsky">
                <span>13호 피부톤</span>
                <span>21호 피부톤</span>
                <span>23호 피부톤</span>
              </div>
            </div>
          )}

          {compareView === 'face' && (
            <div className="grid grid-cols-2 gap-px bg-coolsky flex-1">
              <div className="bg-white flex flex-col">
                <div className="flex-1 overflow-hidden bg-porcelain">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/color/face_swatches_left.jpg`}
                    alt="13 포슬린, 20 바닐라, 20.5 피치우롱 얼굴 발색 컷"
                    className="w-full h-full max-h-[320px] object-cover object-center block"
                  />
                </div>
                <div className="py-2.5 px-2 text-center border-t border-coolsky text-[11px] font-semibold text-deepslate">
                  13 · 20 · 20.5 라이트 쉐이드
                </div>
              </div>
              <div className="bg-white flex flex-col">
                <div className="flex-1 overflow-hidden bg-porcelain">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/color/face_swatches_right.jpg`}
                    alt="21 아이보리, 22 페탈, 23 베이지, 25 탠 얼굴 발색 컷"
                    className="w-full h-full max-h-[320px] object-cover object-center block"
                  />
                </div>
                <div className="py-2.5 px-2 text-center border-t border-coolsky text-[11px] font-semibold text-deepslate">
                  21 · 22 · 23 · 25 뉴트럴·미디엄
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Clean Selected Shade Readout */}
        <div className="lg:col-span-5 min-w-0 bg-porcelain border border-coolsky p-5 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3.5 border-b border-coolsky pb-4">
              <span className="w-14 h-10 shrink-0 inline-flex items-center justify-center drop-shadow-[0_2px_4px_rgba(24,32,40,0.12)]">
                <CreamSmearSwatch gradId="smear-readout" shade={selectedShade} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="text-lg sm:text-xl font-bold text-deepslate whitespace-nowrap">
                    {selectedShade.name}
                  </h3>
                  <span className="text-[11px] font-mono text-subtlegray uppercase tracking-wider">
                    {selectedShade.eng}
                  </span>
                  {selectedShade.isNew && (
                    <span className="text-[10px] font-mono font-semibold text-silksky shrink-0">NEW</span>
                  )}
                </div>
                <p className="text-xs font-medium text-silksky mt-0.5">{selectedShade.tone}</p>
              </div>
            </div>

            <p className="text-sm text-coolgray leading-relaxed mt-4">
              {selectedShade.desc}
            </p>
          </div>

          <div className="pt-4 mt-5 border-t border-coolsky flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
            <span className="text-xs text-subtlegray shrink-0">추천 대상</span>
            <span className="text-xs sm:text-sm font-bold text-deepslate sm:text-right">{selectedShade.rec}</span>
          </div>
        </div>
      </Reveal>

      {/* Subtle Architectural Spotlight: NEW 20.5 Peach Oolong */}
      <Reveal delayMs={130} className="mt-6 sm:mt-8 border border-coolsky bg-white">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-4 lg:col-span-3 relative bg-porcelain border-b md:border-b-0 md:border-r border-coolsky overflow-hidden min-h-[170px] sm:min-h-[200px]">
            <img
              src={`${import.meta.env.BASE_URL}assets/color/peach_oolong_smear.jpg`}
              alt="20.5 피치우롱 제형 스와치"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="md:col-span-8 lg:col-span-9 p-5 sm:p-7 flex flex-col justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono tracking-wider text-silksky font-semibold">
                  NEW COLOR SPOTLIGHT · 20.5
                </span>
                <h3 className="text-lg sm:text-2xl font-bold text-deepslate mt-1">
                  20.5 피치우롱 <span className="font-serif italic font-normal text-coolgray ml-1">Peach Oolong</span>
                </h3>
                <p className="text-xs sm:text-sm text-coolgray leading-relaxed mt-1.5">
                  은은한 피치 빛에 우롱티를 섞은 듯 노란기는 보정하고 혈색은 살려주는 밀키 핑크 베이지 쉐이드입니다.
                </p>
              </div>

              <button
                type="button"
                onClick={handleViewPeachOolong}
                className={`px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer shrink-0 self-start ${
                  selectedShade.id === '20.5'
                    ? 'border-deepslate bg-deepslate text-white hover:bg-silksky hover:border-silksky hover:text-deepslate'
                    : 'border-deepslate bg-white text-deepslate hover:bg-deepslate hover:text-white'
                }`}
              >
                {selectedShade.id === '20.5' ? '피치우롱 발색 위로 보기 ↑' : '피치우롱 발색 보기 ↑'}
              </button>
            </div>

            <div className="border-t border-coolsky pt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-coolgray">
              <p className="flex items-start gap-1.5">
                <span className="font-mono text-silksky font-bold shrink-0">✓</span>
                <span><strong className="text-deepslate font-semibold">21호 아이보리</strong>보다 반 톤 화사한 표현</span>
              </p>
              <p className="flex items-start gap-1.5">
                <span className="font-mono text-silksky font-bold shrink-0">✓</span>
                <span><strong className="text-deepslate font-semibold">20호 바닐라</strong>에서 더욱 쿨한 채도감</span>
              </p>
              <p className="flex items-start gap-1.5">
                <span className="font-mono text-silksky font-bold shrink-0">✓</span>
                <span><strong className="text-deepslate font-semibold">22호 페탈</strong>에서 화사한 톤업 표현</span>
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
