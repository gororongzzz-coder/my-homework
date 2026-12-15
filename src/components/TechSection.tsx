import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { CountUp, Reveal } from './MotionPrimitives';

export default function TechSection() {
  const [activeTech, setActiveTech] = useState<1 | 2 | 3 | 4>(1);
  const [sliderPct, setSliderPct] = useState(50);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const [toneLockOn, setToneLockOn] = useState(true);
  const baContainerRef = useRef<HTMLDivElement | null>(null);

  const updateSliderFromClientX = (clientX: number) => {
    const el = baContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPct(Math.max(6, Math.min(94, pct)));
  };

  const handleSliderKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPct((prev) => Math.max(6, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPct((prev) => Math.min(94, prev + 5));
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingSlider(true);
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingSlider) return;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDraggingSlider(false);
  };

  return (
    <section id="tech" className="bg-icymist/65 border-y border-coolsky py-12 lg:py-24 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-6 sm:mb-7">
          <span className="text-xs font-mono tracking-wider text-silksky">
            03. Core Silk Technology
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-deepslate tracking-tight mt-1.5 leading-snug text-balance">
            답답함은 덜고 24H 화사함은 잠근
            <br />
            <span className="font-serif italic font-normal text-silksky">Triple Silk Technology</span>
          </h2>
        </Reveal>

        {/* Subtle Hairline 3-Credential Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border border-coolsky bg-white divide-y sm:divide-y-0 sm:divide-x divide-coolsky mb-5">
          <div className="px-4 py-2.5 flex items-center justify-between sm:justify-start gap-2.5">
            <span className="text-[11px] font-mono text-silksky font-semibold shrink-0">01</span>
            <span className="text-xs font-semibold text-deepslate truncate">쿠션 최초* 통기성 평가시험 완료</span>
          </div>
          <div className="px-4 py-2.5 flex items-center justify-between sm:justify-start gap-2.5">
            <span className="text-[11px] font-mono text-silksky font-semibold shrink-0">02</span>
            <span className="text-xs font-semibold text-deepslate truncate">최초* 적용 TONE LOCK™ 신기술</span>
          </div>
          <div className="px-4 py-2.5 flex items-center justify-between sm:justify-start gap-2.5">
            <span className="text-[11px] font-mono text-silksky font-semibold shrink-0">03</span>
            <span className="text-xs font-semibold text-deepslate truncate">아모레퍼시픽 독자 특허기술** 적용</span>
          </div>
        </div>

      {/* Rectangular 4-Column Index Tabs */}
      <div role="tablist" aria-label="핵심 테크놀로지" className="grid grid-cols-2 sm:grid-cols-4 border border-coolsky bg-white mb-8">
        <button
          type="button"
          role="tab"
          aria-selected={activeTech === 1}
          onClick={() => setActiveTech(1)}
          className={`px-3 sm:px-5 py-3.5 text-center sm:text-left border-b sm:border-b-0 border-r border-coolsky transition-colors cursor-pointer ${
            activeTech === 1 ? 'bg-deepslate text-white' : 'text-coolgray hover:bg-icymist'
          }`}
        >
          <span className="sm:hidden block text-xs font-bold whitespace-nowrap">01. 통기 · 모공 99.7%</span>
          <span className="hidden sm:block text-sm font-bold whitespace-nowrap">01. 통기성 · 모공 MAX 99.7%</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTech === 2}
          onClick={() => setActiveTech(2)}
          className={`px-3 sm:px-5 py-3.5 text-center sm:text-left border-b sm:border-b-0 sm:border-r border-coolsky transition-colors cursor-pointer ${
            activeTech === 2 ? 'bg-deepslate text-white' : 'text-coolgray hover:bg-icymist'
          }`}
        >
          <span className="sm:hidden block text-xs font-bold whitespace-nowrap">02. 톤 락™ 24H</span>
          <span className="hidden sm:block text-sm font-bold whitespace-nowrap">02. TONE LOCK™ 24H</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTech === 3}
          onClick={() => setActiveTech(3)}
          className={`px-3 sm:px-5 py-3.5 text-center sm:text-left border-r border-coolsky transition-colors cursor-pointer ${
            activeTech === 3 ? 'bg-deepslate text-white' : 'text-coolgray hover:bg-icymist'
          }`}
        >
          <span className="sm:hidden block text-xs font-bold whitespace-nowrap">03. 비건 +6.868%</span>
          <span className="hidden sm:block text-sm font-bold whitespace-nowrap">03. 스키니피케이션 비건</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTech === 4}
          onClick={() => setActiveTech(4)}
          className={`px-3 sm:px-5 py-3.5 text-center sm:text-left transition-colors cursor-pointer ${
            activeTech === 4 ? 'bg-deepslate text-white' : 'text-coolgray hover:bg-icymist'
          }`}
        >
          <span className="sm:hidden block text-xs font-bold whitespace-nowrap">04. 워터프루프</span>
          <span className="hidden sm:block text-sm font-bold whitespace-nowrap">04. 메이크업 워터프루프</span>
        </button>
      </div>

      {/* TAB 01: BREATHABLE & BEFORE/AFTER SLIDER */}
      {activeTech === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h3 className="text-xl sm:text-3xl font-bold text-deepslate leading-snug text-balance">
              피부가 숨 쉬는 초슬림 레이어,
              <br />
              공들인 듯 매끈한 결 커버
            </h3>
            <p className="text-xs sm:text-sm text-coolgray leading-relaxed">
              아모레퍼시픽 특허 미세 메쉬막 기술로 숨 쉬는 실크 레이어가 피부 위에서 스며들 듯 겹겹이 쌓이며, 텍스처의 존재감 없이 완성도 높은 커버를 완성합니다.
            </p>

            {/* Compact Breathable Micro-Mesh Structural Strip */}
            <div className="border border-coolsky bg-white p-3.5 flex items-center gap-4">
              <svg viewBox="0 0 110 56" className="w-24 h-12 shrink-0" aria-hidden="true">
                <defs>
                  <pattern id="techMeshGrid" width="8" height="8" patternUnits="userSpaceOnUse">
                    <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#89B0D0" strokeWidth="0.7" opacity="0.65" />
                  </pattern>
                </defs>
                {/* Lower skin/base film */}
                <polygon points="10,42 78,42 98,30 30,30" fill="#EDF4FA" stroke="#B6CBE0" strokeWidth="1" />
                {/* Breathable ultra-slim mesh upper layer */}
                <polygon points="10,28 78,28 98,16 30,16" fill="url(#techMeshGrid)" stroke="#182028" strokeWidth="1" />
                {/* Airflow vectors passing through mesh */}
                <path d="M 38 6 L 44 22 M 56 4 L 62 20 M 74 6 L 80 22" stroke="#89B0D0" strokeWidth="1.2" strokeDasharray="2 2" />
                <polygon points="44,24 41,19 46,20" fill="#89B0D0" />
                <polygon points="62,22 59,17 64,18" fill="#89B0D0" />
                <polygon points="80,24 77,19 82,20" fill="#89B0D0" />
              </svg>
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-silksky font-semibold">BREATHABLE MICRO-MESH</p>
                <p className="text-xs font-bold text-deepslate mt-0.5">답답함 없이 공기가 통하는 초슬림 메쉬막</p>
              </div>
            </div>

            <div className="grid grid-cols-3 border-y border-coolsky py-4 gap-3 sm:gap-4">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-deepslate tabular-nums">
                  <CountUp end={96.6} decimals={1} suffix="%" />
                </p>
                <span className="text-[11px] sm:text-xs text-coolgray mt-1 block">통기성 평가 완료*</span>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-deepslate tabular-nums">
                  <span className="text-xs font-mono text-silksky mr-0.5 align-top">MAX</span>
                  <CountUp end={99.7} decimals={1} suffix="%" />
                </p>
                <span className="text-[11px] sm:text-xs text-coolgray mt-1 block">직후 모공 커버 효과</span>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-deepslate tabular-nums">
                  <CountUp end={24} suffix="H" />
                </p>
                <span className="text-[11px] sm:text-xs text-coolgray mt-1 block">모공 면적·수 &amp; 결 커버</span>
              </div>
            </div>

            <p className="text-[11px] text-subtlegray leading-relaxed">
              *자사 최초 · **특허 출원 P2025-00043-KR01 · (주)더마프로 (통기성 31명 25.09.22–10.15 / 모공·결 커버 30명 25.09.22–10.01)
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-coolgray mb-2.5">
              <span className="font-semibold text-deepslate">Before / After 결·모공 커버 비교</span>
              <div className="flex items-center gap-1.5">
                {[
                  { label: 'Before', pct: 92 },
                  { label: '50 : 50', pct: 50 },
                  { label: 'After', pct: 8 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setSliderPct(preset.pct)}
                    className={`px-2 py-0.5 text-[10px] font-mono border transition-colors cursor-pointer ${
                      Math.abs(sliderPct - preset.pct) < 6
                        ? 'border-deepslate bg-deepslate text-white'
                        : 'border-coolsky bg-white text-coolgray hover:border-deepslate hover:text-deepslate'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
                <span className="hidden sm:inline font-mono text-[11px] text-silksky tabular-nums ml-1">
                  {Math.round(sliderPct)}%
                </span>
              </div>
            </div>

            <div
              ref={baContainerRef}
              role="slider"
              tabIndex={0}
              aria-label="Before and After 피부결 비교 슬라이더"
              aria-valuemin={6}
              aria-valuemax={94}
              aria-valuenow={Math.round(sliderPct)}
              onKeyDown={handleSliderKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="ba-container relative w-full aspect-[500/270] border border-coolsky bg-porcelain overflow-hidden cursor-ew-resize select-none focus-visible:outline-2 focus-visible:outline-deepslate"
            >
              {/* AFTER: Real Skin Cropped Photo */}
              <div className="absolute inset-0">
                <img
                  src={`${import.meta.env.BASE_URL}assets/tech/pore_after.jpg`}
                  alt="실크 스킨 레이어 쿠션 도포 후 모공·결 커버 피부 표현"
                  draggable={false}
                  className="w-full h-full object-cover object-center select-none pointer-events-none"
                />
                <span className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-deepslate/90 text-white text-[10px] sm:text-[11px] font-mono tracking-wider pointer-events-none">
                  AFTER · SILK LAYER
                </span>
              </div>

              {/* BEFORE: Real Bare Skin Cropped Photo */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/tech/pore_before.jpg`}
                  alt="쿠션 도포 전 모공과 피부결 상태"
                  draggable={false}
                  className="w-full h-full object-cover object-center select-none pointer-events-none"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-white/95 text-deepslate border border-coolsky text-[10px] sm:text-[11px] font-mono tracking-wider pointer-events-none">
                  BEFORE · 도포 전
                </span>
              </div>

              <div className="absolute top-0 bottom-0 w-px bg-white shadow-[0_0_6px_rgba(24,32,40,0.45)] pointer-events-none" style={{ left: `${sliderPct}%` }}>
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-white border border-deepslate flex items-center justify-center text-deepslate text-xs font-bold shadow-md">
                  ⇄
                </div>
              </div>
            </div>
            <p className="text-[11px] text-subtlegray mt-2 text-right">
              *소비자의 이해를 돕기 위한 테스트로 개인차가 있을 수 있습니다.
            </p>
          </div>
        </div>
      )}

      {/* TAB 02: TONE LOCK™ */}
      {activeTech === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-[11px] font-mono tracking-wider text-silksky">
                자사 최초 적용 신기술 · First-in-Brand
              </span>
              <h3 className="text-xl sm:text-3xl font-bold text-deepslate leading-snug text-balance mt-1">
                TONE LOCK™으로
                <br />
                오늘 내내 화사한 상앗빛 컬러
              </h3>
              <p className="text-xs sm:text-sm text-coolgray leading-relaxed mt-2.5">
                밀착 지속을 돕는 얇고 새틴한 보호막을 더해 시간 경과에도 다크닝 없이 맑은 톤을 유지합니다.
              </p>
            </div>

            {/* Key Color & Dispersion Specs */}
            <div className="divide-y divide-coolsky border-y border-coolsky text-xs sm:text-sm">
              <div className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <span className="font-bold text-deepslate whitespace-nowrap">AP GRID 컬러체계</span>
                <span className="text-coolgray sm:text-right">KAIST Color Lab × 아모레퍼시픽 공동개발</span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <span className="font-bold text-deepslate whitespace-nowrap">피그먼트 분산 노하우</span>
                <span className="text-coolgray sm:text-right">탁하지 않게, 화사하고 맑은 톤 그대로</span>
              </div>
            </div>

            {/* Interactive TONE LOCK™ Switch */}
            <div>
              <div className="flex items-center justify-between text-[11px] text-coolgray mb-2">
                <span className="font-semibold text-deepslate">TONE LOCK™ 보호막 시뮬레이션</span>
                <span className="font-mono text-silksky">{toneLockOn ? 'PROTECTION ON' : 'PROTECTION OFF'}</span>
              </div>
              <button
                type="button"
                onClick={() => setToneLockOn((prev) => !prev)}
                aria-pressed={toneLockOn}
                className={`rail-switch w-full sm:max-w-xs h-11 sm:h-12 flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepslate ${
                  toneLockOn ? 'is-on' : ''
                }`}
              >
                <div className="rail-thumb absolute top-0 left-0 w-1/2 h-full bg-deepslate z-0" />
                <span
                  className={`relative z-10 w-1/2 text-center text-xs font-mono transition-colors ${
                    !toneLockOn ? 'font-bold text-white' : 'font-semibold text-coolgray'
                  }`}
                >
                  OFF
                </span>
                <span
                  className={`relative z-10 w-1/2 text-center text-xs font-mono transition-colors ${
                    toneLockOn ? 'font-bold text-white' : 'font-semibold text-coolgray'
                  }`}
                >
                  TONE LOCK ON
                </span>
              </button>
            </div>

            <p className="text-[11px] text-subtlegray leading-relaxed">
              *24시간 안티 다크닝 인체 적용 시험 완료 · 만 25–35세 여성 30명 · (주)더마프로 (25.09.22–25.10.01)
            </p>
          </div>

          <div className="lg:col-span-7 border border-coolsky bg-white">
            {/* Comparison Header Bar */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-coolsky bg-porcelain flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg sm:text-xl font-bold text-deepslate tabular-nums">24H</span>
                <span className="text-xs font-semibold text-deepslate">안티 다크닝 컬러 유지 비교</span>
              </div>
              <span
                className={`text-[11px] font-mono font-semibold ${
                  toneLockOn ? 'text-silksky' : 'text-coolgray'
                }`}
              >
                {toneLockOn ? '새틴 보호막 ON · 상앗빛 유지' : '일반 베이스 · 시간별 톤 다운'}
              </span>
            </div>

            {/* 0H -> 8H -> 24H Progression */}
            <div className="grid grid-cols-3 divide-x divide-coolsky">
              <div className="p-3 sm:p-5 text-center">
                <div
                  className="h-28 sm:h-44 border border-black/5 mb-3 relative overflow-hidden transition-colors duration-300"
                  style={{ backgroundColor: '#F5DDD0' }}
                >
                  {toneLockOn && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 55%)',
                      }}
                    />
                  )}
                </div>
                <p className="font-mono text-xs font-bold text-deepslate tabular-nums">0H · 직후</p>
                <p className="text-[11px] text-coolgray mt-0.5">맑은 상앗빛</p>
              </div>

              <div className="p-3 sm:p-5 text-center">
                <div
                  className="h-28 sm:h-44 border border-black/5 mb-3 relative overflow-hidden transition-colors duration-300"
                  style={{ backgroundColor: toneLockOn ? '#F4DAD0' : '#DFBEA7' }}
                >
                  {toneLockOn && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 55%)',
                      }}
                    />
                  )}
                </div>
                <p className="font-mono text-xs font-bold text-deepslate tabular-nums">8H 후</p>
                <p className="text-[11px] text-coolgray mt-0.5">
                  {toneLockOn ? '화사함 유지' : '톤 다운 시작'}
                </p>
              </div>

              <div className="p-3 sm:p-5 text-center">
                <div
                  className="h-28 sm:h-44 border border-black/5 mb-3 relative overflow-hidden transition-colors duration-300"
                  style={{ backgroundColor: toneLockOn ? '#F2D6C8' : '#C89F84' }}
                >
                  {toneLockOn && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 55%)',
                      }}
                    />
                  )}
                </div>
                <p className="font-mono text-xs font-bold text-deepslate tabular-nums">24H 후</p>
                <p className="text-[11px] text-coolgray mt-0.5">
                  {toneLockOn ? 'Anti-Darkening' : '다크닝·칙칙함'}
                </p>
              </div>
            </div>

            {/* Bottom Summary Strip */}
            <div className="px-4 sm:px-6 py-3 border-t border-coolsky bg-icymist/45 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[11px] text-coolgray">
              <span>피그먼트 분산 + 얇은 새틴 보호막 결합</span>
              <span className="font-semibold text-deepslate">
                {toneLockOn ? '오늘 내내 처음처럼 맑은 톤' : '피지·산화로 인한 톤 변화 발생'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 03: SKINIFICATION VEGAN TEXTURE */}
      {activeTech === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-xl sm:text-3xl font-bold text-deepslate">
              스키니피케이션 비건 텍스처
            </h3>

            <div className="divide-y divide-coolsky border-y border-coolsky text-xs sm:text-sm">
              <div className="py-3 flex items-baseline justify-between gap-4">
                <span className="font-bold text-deepslate whitespace-nowrap">12만회 듀얼 커버 파우더</span>
                <span className="text-coolgray text-right">수분 프라이밍 성분 + 정밀 블렌딩</span>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <span className="font-bold text-deepslate whitespace-nowrap">NMN (First-in-Brand)</span>
                <span className="text-coolgray text-right">자사 최초 적용 스킨케어 핵심 성분</span>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <span className="font-bold text-deepslate whitespace-nowrap">DUAL PDRN</span>
                <span className="text-coolgray text-right">Lacto + BLUE PDRN</span>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <span className="font-bold text-deepslate whitespace-nowrap">Low-Molecular HA</span>
                <span className="text-coolgray text-right">저분자 히알루론산 깊은 보습</span>
              </div>
            </div>

            {/* Clean 6-Credential Formula Spec Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-coolsky border border-coolsky text-[11px]">
              <div className="p-2.5 bg-white">
                <p className="font-semibold text-deepslate">피부 자극 스코어 0.0</p>
                <p className="text-[10px] text-subtlegray mt-0.5">*21호 아이보리 기준</p>
              </div>
              <div className="p-2.5 bg-white">
                <p className="font-semibold text-deepslate">아모레퍼시픽 피부과 테스트</p>
                <p className="text-[10px] text-subtlegray mt-0.5">*21호 아이보리 기준</p>
              </div>
              <div className="p-2.5 bg-white">
                <p className="font-semibold text-deepslate">블루라이트 차단 테스트</p>
                <p className="text-[10px] text-subtlegray mt-0.5">*21호 아이보리 기준</p>
              </div>
              <div className="p-2.5 bg-white">
                <p className="font-semibold text-deepslate">비건 인증 완료</p>
                <p className="text-[10px] text-subtlegray mt-0.5">Vegan Certified</p>
              </div>
              <div className="p-2.5 bg-white">
                <p className="font-semibold text-deepslate">알레르기 유발 향료 FREE</p>
                <p className="text-[10px] text-subtlegray mt-0.5">Allergen-Free</p>
              </div>
              <div className="p-2.5 bg-white">
                <p className="font-semibold text-deepslate">9가지 성분 FREE</p>
                <p className="text-[10px] text-subtlegray mt-0.5">타르색소·탤크 외 무첨가</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 border border-coolsky bg-white p-5 sm:p-8">
            <div className="flex items-center justify-between border-b border-coolsky pb-4 mb-5 gap-3">
              <div>
                <p className="text-sm font-bold text-deepslate">피부 수분량 증대 인체 적용 시험</p>
                <p className="text-[11px] text-subtlegray mt-0.5">(주)더마프로 · 만 25–35세 여성 30명 · 25.09.22–10.01</p>
              </div>
              <span className="font-serif text-2xl sm:text-3xl font-bold text-deepslate tabular-nums shrink-0">
                <CountUp end={6.868} decimals={3} prefix="+" suffix="%" />
              </span>
            </div>

            <div className="flex items-end justify-around h-40 sm:h-44 pt-4 border-b border-deepslate/20">
              <div className="flex flex-col items-center w-24">
                <span className="text-xs font-mono text-coolgray mb-2 tabular-nums">
                  <CountUp end={63.121} decimals={3} />
                </span>
                <div className="w-14 sm:w-16 bg-coolsky transition-all duration-700" style={{ height: '96px' }} />
              </div>
              <div className="flex flex-col items-center w-24">
                <span className="text-sm font-mono font-bold text-deepslate mb-2 tabular-nums">
                  <CountUp end={67.456} decimals={3} />
                </span>
                <div className="w-14 sm:w-16 bg-deepslate transition-all duration-700" style={{ height: '124px' }} />
              </div>
            </div>

            <div className="flex justify-around text-xs font-semibold text-coolgray mt-3">
              <span className="w-24 text-center">사용 전</span>
              <span className="w-24 text-center text-deepslate">사용 직후</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 04: MAKEUP WATERPROOF */}
      {activeTech === 4 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-[11px] font-mono tracking-wider text-silksky">
                04. Waterproof Adherence
              </span>
              <h3 className="text-xl sm:text-3xl font-bold text-deepslate leading-snug text-balance mt-1">
                물과 땀에도 무너지지 않는
                <br />
                메이크업 워터프루프
              </h3>
              <p className="text-xs sm:text-sm text-coolgray leading-relaxed mt-2.5">
                가볍게 피팅되는 초슬림 레이어 보호막이 물기가 닿아도 들뜨거나 얼룩지지 않고 처음 피부 표현을 그대로 지켜줍니다.
              </p>
            </div>

            <div className="border-y border-coolsky py-4 divide-y divide-coolsky text-xs sm:text-sm">
              <div className="pb-3 flex items-baseline justify-between gap-4">
                <span className="font-bold text-deepslate whitespace-nowrap">임상 완료</span>
                <span className="text-coolgray text-right">메이크업 워터프루프 인체 적용 시험</span>
              </div>
              <div className="pt-3 flex items-baseline justify-between gap-4">
                <span className="font-bold text-deepslate whitespace-nowrap">피험자 · 기관</span>
                <span className="text-coolgray text-right">만 25–35세 여성 30명 · (주)더마프로</span>
              </div>
            </div>

            <p className="text-[11px] text-subtlegray leading-relaxed">
              *시험기관 (주)더마프로 · 시험기간 25.09.22–25.10.01 · 만 25–35세 여성 피험자 30명 기준
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-coolsky bg-white p-2.5 sm:p-3">
              <div className="relative aspect-[640/394] bg-icymist overflow-hidden">
                <video
                  src={`${import.meta.env.BASE_URL}assets/tech/waterproof_hand.mp4`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="실크 스킨 레이어 쿠션 메이크업 워터프루프 테스트 영상"
                  className="w-full h-full object-cover block"
                />
                <span className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-deepslate/90 text-white text-[10px] sm:text-[11px] font-mono tracking-wider">
                  WATERPROOF · TEST PASSED
                </span>
              </div>
              <div className="pt-2.5 px-1 flex items-center justify-between text-[11px] font-mono text-coolgray">
                <span>유수분·물기 접촉 후 번짐 없음</span>
                <span className="text-deepslate font-semibold">30명 인체 적용 시험 완료</span>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </section>
  );
}
