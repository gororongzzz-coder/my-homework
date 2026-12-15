import { CountUp, Reveal } from './MotionPrimitives';

export default function CoCreationSection() {
  return (
    <section id="cocreation" className="bg-deepslate text-white border-y border-white/10 py-16 sm:py-24 lg:py-28 px-4 sm:px-8">
      <Reveal className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Clean Gallery-Framed Studio Portrait (Original Background Intact, No Frame Text) */}
          <div className="lg:col-span-5">
            <div className="max-w-md mx-auto lg:max-w-none bg-white p-2.5 sm:p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-white/20">
              <div className="aspect-[448/568] overflow-hidden bg-icymist">
                <img
                  src={`${import.meta.env.BASE_URL}assets/collab/soyoon_framed.jpg`}
                  alt="에스쁘아 × 소윤 실크 스킨 레이어 쿠션 공동 개발 화보"
                  className="w-full h-full object-cover object-top block select-none"
                />
              </div>
            </div>
          </div>

          {/* Right: Prominent ESPOIR x SOYOON Header, Quote, Development Note & 3 Metrics */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <div>
              <p className="text-xl sm:text-2xl lg:text-3xl font-mono font-bold tracking-tight text-silksky">
                01. ESPOIR × SOYOON
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mt-2 leading-snug text-balance">
                건성부터 수부지까지, 사계절 내내 완성되는
                <br />
                <span className="font-serif italic font-normal text-silksky">Easy Perfection</span>
              </h2>
              <blockquote className="text-sm sm:text-lg text-white/95 font-medium leading-relaxed mt-4">
                “제 쿠션의 목적은 한 가지에요. <strong className="text-silksky font-semibold">공들인 듯한 완성도 있는 피부 표현</strong>을 누구나, 편하게!”
              </blockquote>
            </div>

            <div className="border-l-2 border-silksky bg-white/[0.05] px-5 py-4">
              <p className="text-xs font-mono tracking-wider text-silksky font-semibold">
                소윤&apos;s 개발 노트
              </p>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed mt-1.5">
                특별한 스킬 없이도 스미듯 편안하게 밀착되고, 건성부터 수부지까지 사계절 내내 예쁜 피부를 만들어 주는 궁극의 쿠션. 에스쁘아의 컬러 조색 노하우를 바탕으로 수십 번의 깐깐한 샘플링 과정을 거쳐 오랜 시간 탄탄하게 유지되는 피치 베이지 컬러까지 함께 개발했어요.
              </p>
            </div>

            {/* 3 Clean Scannable Metrics */}
            <div className="grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-6 text-center sm:text-left">
              <div className="px-2 sm:pr-6 sm:pl-0">
                <p className="font-serif text-3xl sm:text-5xl font-semibold text-white tabular-nums">
                  <CountUp end={96.6} decimals={1} suffix="%" />
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white mt-2">
                  편안한 밀착감
                </p>
                <p className="hidden sm:block text-[11px] font-mono text-silksky mt-0.5">
                  Comfort Fit
                </p>
              </div>

              <div className="px-2 sm:px-6">
                <p className="font-serif text-3xl sm:text-5xl font-semibold text-white tabular-nums">
                  <CountUp end={90.0} decimals={1} suffix="%" />
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white mt-2">
                  얇고 가벼운 커버
                </p>
                <p className="hidden sm:block text-[11px] font-mono text-silksky mt-0.5">
                  Feather Layer
                </p>
              </div>

              <div className="px-2 sm:pl-6 sm:pr-0">
                <p className="font-serif text-3xl sm:text-5xl font-semibold text-silksky">
                  All-Season
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white mt-2">
                  건성~수부지 맞춤
                </p>
                <p className="hidden sm:block text-[11px] font-mono text-white/60 mt-0.5">
                  7 Shades Unified
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-white/50 mt-10 pt-5 border-t border-white/10">
          *(주)더마프로 · 만 25~35세 여성 30명 인체적용 및 사용감 평가 기준
        </p>
      </Reveal>
    </section>
  );
}
