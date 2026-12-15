import { Reveal } from './MotionPrimitives';

interface FinishCardConfig {
  num: string;
  eng: string;
  kor: string;
  puffImg: string;
  puffAlt: string;
  puffLabel: string;
  puffName: string;
  puffDesc: string;
  prepName: string;
  prepDesc: string;
  prepUrl: string;
  resultText: string;
  stageClass: string;
}

const FINISH_CARDS: FinishCardConfig[] = [
  {
    num: '01',
    eng: 'SILK MATTE',
    kor: '탄탄한 실크 매트 조합',
    puffImg: `${import.meta.env.BASE_URL}assets/puffs/silk_puff.png`,
    puffAlt: 'NEW 실크 스킨 퍼프 누끼 이미지',
    puffLabel: 'PUFF · #매끈실키퍼프',
    puffName: 'NEW 실크 스킨 퍼프',
    puffDesc: '커버력은 물론 균일한 밀착력과 제형 전달력을 고려해 섬세하게 설계한 3중 레이어 퍼프로 텍스처의 광감을 탄탄하게 다져줍니다.',
    prepName: '본딩 프라이머',
    prepDesc: '모공·결을 매끈하게 잡아 흔들림 없는 매티파잉 베이스',
    prepUrl: 'https://www.espoir.com/ko/shop/shop_prd_view.do?i_sProductcd=125107244',
    resultText: '보송하고 매끈한 실크 매트 결 커버',
    stageClass: 'bg-icymist/45',
  },
  {
    num: '02',
    eng: 'GLOW LAYERING',
    kor: '윤기 레이어링 글로우 조합',
    puffImg: `${import.meta.env.BASE_URL}assets/puffs/beglow_puff.png`,
    puffAlt: '비글로우 퍼프 누끼 이미지',
    puffLabel: 'PUFF · 호환 퍼프',
    puffName: '비글로우 퍼프',
    puffDesc: '쿠션 텍스처에 은은한 윤기를 얇게 레이어링해 주는 마감 퍼프',
    prepName: '워터 스플래시 선크림 세라마이드',
    prepDesc: '피부 속부터 맑고 촉촉한 수분 광감을 채워주는 프렙',
    prepUrl: 'https://www.espoir.com/ko/shop/shop_prd_view.do?i_sProductcd=125107253',
    resultText: '맑게 빛나는 내추럴 글로우 스킨',
    stageClass: 'bg-[#FAF5F2]',
  },
];

export default function ArtistTipSection() {
  return (
    <section id="artist-tip" className="py-12 lg:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <Reveal className="mb-8 sm:mb-10 max-w-2xl">
        <span className="text-xs font-mono tracking-wider text-silksky">
          05. PRO ARTIST KATE · Finish Styling
        </span>
        <h2 className="text-2xl sm:text-4xl font-bold text-deepslate tracking-tight mt-1.5 leading-snug text-balance">
          프렙과 퍼프 조합으로 완성하는
          <br />
          <span className="font-serif italic font-normal text-silksky">Silk Matte &amp; Glow Styling</span>
        </h2>
        <p className="text-xs sm:text-sm text-coolgray mt-2.5 leading-relaxed">
          <span className="font-mono font-semibold text-deepslate">KATE TIP</span> · 쿠션 전 프렙과 퍼프 조합만으로 매트부터 글로우까지 피니쉬를 자유롭게 조절할 수 있습니다.
        </p>
      </Reveal>

      {/* Side-by-Side 2-Column Formula Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FINISH_CARDS.map((card, idx) => (
          <Reveal key={card.num} delayMs={idx * 120} className="flex">
          <article className="border border-coolsky bg-white flex flex-col w-full transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(24,32,40,0.06)]">
            {/* Card Title Bar */}
            <div className="px-5 sm:px-6 py-4 border-b border-coolsky flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-mono text-silksky">{card.num}</span>
                <h3 className="text-base sm:text-lg font-bold text-deepslate tracking-tight">
                  {card.kor}
                </h3>
              </div>
              <span className="text-[11px] font-mono tracking-wider text-coolgray shrink-0">
                {card.eng}
              </span>
            </div>

            {/* Isolated Cutout Puff Showcase + Immediate Puff Description */}
            <div className="border-b border-coolsky/70">
              <div className={`${card.stageClass} px-6 py-7 flex items-center justify-center border-b border-coolsky`}>
                <img
                  src={card.puffImg}
                  alt={card.puffAlt}
                  className="h-36 sm:h-40 w-auto object-contain drop-shadow-[0_14px_20px_rgba(37,44,54,0.16)] transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>

              <div className="px-5 sm:px-6 py-4">
                <span className="text-[11px] font-mono tracking-wider text-silksky">
                  {card.puffLabel}
                </span>
                <div className="text-sm sm:text-base font-bold text-deepslate mt-0.5">
                  {card.puffName}
                </div>
                <p className="text-xs text-coolgray mt-1 leading-relaxed">
                  {card.puffDesc}
                </p>
              </div>
            </div>

            {/* Prep Pairing Recommendation + Official Store Buy Link */}
            <div className="px-5 sm:px-6 py-4 flex-1 flex flex-col justify-center">
              <span className="text-[11px] font-mono tracking-wider text-silksky">
                PAIR WITH · PREP
              </span>
              <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
                <div className="text-sm sm:text-base font-bold text-deepslate">
                  {card.prepName}
                </div>
                <a
                  href={card.prepUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${card.prepName} 공식몰 구매하러 가기`}
                  className="px-3 py-1.5 border border-deepslate text-[11px] font-semibold text-deepslate hover:bg-deepslate hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  구매하러 가기 ↗
                </a>
              </div>
              <p className="text-xs text-coolgray mt-1.5 leading-relaxed">
                {card.prepDesc}
              </p>
            </div>

            {/* Clear Finish Result Footer */}
            <div className="px-5 sm:px-6 py-3.5 bg-deepslate text-white flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono tracking-wider text-silksky shrink-0">
                FINISH
              </span>
              <span className="text-xs sm:text-sm font-medium text-right">
                {card.resultText}
              </span>
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
