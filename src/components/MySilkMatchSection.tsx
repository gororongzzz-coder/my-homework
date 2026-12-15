import { useState } from 'react';
import {
  FINISH_MODES,
  SHADES,
  SKIN_TYPE_RECIPES,
  recommendShade,
  type ShadeOption,
  type SkinBaseNumber,
  type SkinTypeKey,
  type ToneGoal,
} from '../data/productData';
import { Reveal } from './MotionPrimitives';

function MatchCreamSwatch({ shade }: { shade: ShadeOption }) {
  return (
    <svg viewBox="20 34 282 138" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="match-smear-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={shade.light} />
          <stop offset="55%" stopColor={shade.hex} />
          <stop offset="100%" stopColor={shade.dark} />
        </linearGradient>
      </defs>
      <path
        d="M30,126 C42,64 112,34 192,42 C248,48 290,74 294,102 C296,128 240,158 166,162 C102,165 22,172 30,126 Z"
        fill="url(#match-smear-grad)"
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

interface MySilkMatchSectionProps {
  selectedShade: ShadeOption;
  onSelectShade: (id: string) => void;
  onOpenBuyWithShade: (id: string) => void;
}

const BASE_NUMBERS: SkinBaseNumber[] = ['13', '20', '21', '22', '23', '25'];

const TONE_GOALS: { key: ToneGoal; label: string }[] = [
  { key: 'brighter', label: '반 톤 화사하게' },
  { key: 'natural', label: '내추럴 톤 유지' },
];

export default function MySilkMatchSection({
  selectedShade,
  onSelectShade,
  onOpenBuyWithShade,
}: MySilkMatchSectionProps) {
  const [baseNumber, setBaseNumber] = useState<SkinBaseNumber>('21');
  const [toneGoal, setToneGoal] = useState<ToneGoal>('brighter');
  const [skinType, setSkinType] = useState<SkinTypeKey>('combo');

  const shadeResult = recommendShade(baseNumber, toneGoal);
  const matchedShade = SHADES.find((s) => s.id === shadeResult.shadeId) ?? SHADES[2];
  const recipe = SKIN_TYPE_RECIPES[skinType];
  const finishInfo = FINISH_MODES[recipe.recommendedFinish];
  const puffImg =
    recipe.recommendedFinish === 'matte'
      ? `${import.meta.env.BASE_URL}assets/puffs/silk_puff.png`
      : `${import.meta.env.BASE_URL}assets/puffs/beglow_puff.png`;

  const isApplied = selectedShade.id === matchedShade.id;

  return (
    <section id="match" className="bg-icymist/70 border-y border-coolsky py-12 lg:py-24 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-8 sm:mb-10 max-w-2xl">
          <span className="text-xs font-mono tracking-wider text-silksky">
            MY SILK MATCH · 10-Second Finder
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-deepslate tracking-tight mt-1.5 leading-snug text-balance">
            두 번의 선택으로 찾는 나만의
            <br />
            <span className="font-serif italic font-normal text-silksky">Personal Silk Recipe</span>
          </h2>
          <p className="text-xs sm:text-sm text-coolgray mt-2.5 leading-relaxed">
            평소 호수와 피부 고민만 선택하면, 어울리는 쉐이드와 KATE 프렙·퍼프 조합을 한눈에 맞춰 드립니다.
          </p>
        </Reveal>

        <Reveal delayMs={80} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: 2-Step Interactive Configurator */}
          <div className="lg:col-span-5 bg-white border border-coolsky p-5 sm:p-7 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Step 01: Base Shade */}
              <div>
                <div className="flex items-baseline justify-between mb-2.5">
                  <span className="text-[11px] font-mono tracking-wider text-silksky">
                    STEP 01 · 평소 쓰는 호수
                  </span>
                  <span className="text-xs font-bold text-deepslate tabular-nums">{baseNumber}호</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2">
                  {BASE_NUMBERS.map((num) => {
                    const active = baseNumber === num;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setBaseNumber(num)}
                        className={`h-10 border text-xs font-mono font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-deepslate text-white border-deepslate'
                            : 'bg-porcelain text-coolgray border-coolsky hover:border-deepslate hover:text-deepslate'
                        }`}
                      >
                        {num}호
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 02: Skin Type & Tone Goal */}
              <div>
                <span className="block text-[11px] font-mono tracking-wider text-silksky mb-2.5">
                  STEP 02 · 피부 타입 &amp; 원하는 무드
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
                  {(Object.keys(SKIN_TYPE_RECIPES) as SkinTypeKey[]).map((key) => {
                    const item = SKIN_TYPE_RECIPES[key];
                    const active = skinType === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSkinType(key)}
                        className={`px-3.5 py-2.5 border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-deepslate text-white border-deepslate'
                            : 'bg-porcelain text-coolgray border-coolsky hover:border-deepslate hover:text-deepslate'
                        }`}
                      >
                        <span className="text-xs font-bold">{item.label}</span>
                        <span className={`text-[10px] font-mono ${active ? 'text-silksky' : 'text-subtlegray'}`}>
                          {item.recommendedFinish === 'matte' ? 'SILK MATTE' : 'GLOW'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-2 mt-3">
                  {TONE_GOALS.map((goal) => {
                    const active = toneGoal === goal.key;
                    return (
                      <button
                        key={goal.key}
                        type="button"
                        onClick={() => setToneGoal(goal.key)}
                        className={`py-2 px-3 border text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-icymist text-deepslate border-deepslate'
                            : 'bg-white text-coolgray border-coolsky hover:border-deepslate hover:text-deepslate'
                        }`}
                      >
                        {goal.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Personalized Kit Output */}
          <div className="lg:col-span-7 bg-white border border-coolsky flex flex-col justify-between">
            <div>
              {/* Header Strip */}
              <div className="px-5 sm:px-7 py-4 border-b border-coolsky bg-deepslate text-white flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono tracking-wider text-silksky">
                  YOUR SILK RECIPE
                </span>
                <span className="text-xs font-bold">
                  {finishInfo.code}
                </span>
              </div>

              {/* 2-Part Recommendation Body */}
              <div className="divide-y divide-coolsky">
                {/* Part A: Recommended Shade */}
                <div className="px-5 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-3.5 shrink-0">
                    <span className="w-14 h-10 shrink-0 inline-flex items-center justify-center drop-shadow-[0_2px_6px_rgba(24,32,40,0.16)]">
                      <MatchCreamSwatch shade={matchedShade} />
                    </span>
                    <div>
                      <span className="text-[10px] font-mono tracking-wider text-silksky block">
                        RECOMMENDED SHADE
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-deepslate">{matchedShade.name}</span>
                        <span className="text-[11px] font-mono text-subtlegray">{matchedShade.eng}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-coolgray leading-relaxed sm:border-l sm:border-coolsky sm:pl-4">
                    {shadeResult.reason}
                  </p>
                </div>

                {/* Part B: Recommended Prep + Puff + KATE Tip */}
                <div className="px-5 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="w-20 h-20 bg-icymist/60 border border-coolsky flex items-center justify-center shrink-0 p-2">
                    <img
                      src={puffImg}
                      alt={finishInfo.puffName}
                      className="w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(24,32,40,0.14)]"
                    />
                  </div>
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <span className="text-[10px] font-mono tracking-wider text-silksky block">
                      PREP + PUFF · {recipe.touchCount}
                    </span>
                    <p className="text-sm font-bold text-deepslate">
                      {finishInfo.prepName} + {finishInfo.puffName}
                    </p>
                    <p className="text-xs text-coolgray leading-relaxed">
                      {recipe.tip}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="px-5 sm:px-7 py-4 border-t border-coolsky bg-porcelain grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onSelectShade(matchedShade.id)}
                className={`py-3 px-4 border text-xs font-bold transition-colors cursor-pointer ${
                  isApplied
                    ? 'border-deepslate bg-icymist text-deepslate'
                    : 'border-deepslate bg-white text-deepslate hover:bg-deepslate hover:text-white'
                }`}
              >
                {isApplied ? `✓ 현재 ${matchedShade.name} 적용됨` : `${matchedShade.name} 쉐이드 적용`}
              </button>
              <button
                type="button"
                onClick={() => onOpenBuyWithShade(matchedShade.id)}
                className="py-3 px-4 bg-deepslate text-white text-xs font-bold tracking-wider uppercase hover:bg-silksky hover:text-deepslate transition-colors cursor-pointer"
              >
                추천 조합 바로 구매 →
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
