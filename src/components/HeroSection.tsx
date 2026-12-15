import { useState } from 'react';
import { SHADES, type ShadeOption } from '../data/productData';

interface HeroSectionProps {
  selectedShade: ShadeOption;
  onSelectShade: (id: string) => void;
  onJumpToColor: () => void;
  onOpenBuyModal: () => void;
}

export default function HeroSection({
  selectedShade,
  onSelectShade,
  onJumpToColor,
  onOpenBuyModal,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="overview" className="pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* LEFT: CLEAN ISOLATED STUDIO PRODUCT PHOTO */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square bg-icymist border border-coolsky overflow-hidden">
            {!imgError ? (
              <img
                src={`${import.meta.env.BASE_URL}src/assets/images/espoir_cushion_hero_composite_1797260303963.jpg`}
                alt="에스쁘아 실크 스킨 레이어 쿠션 SPF42 PA++"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-icymist via-porcelain to-coolsky">
                <p className="font-serif italic text-2xl sm:text-3xl text-deepslate">Silk Skin Layer Cushion</p>
                <p className="text-xs text-coolgray mt-2">에스쁘아 실크 스킨 레이어 쿠션 SPF42 PA++</p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: CLEAN UNBOXED PURCHASE MODULE */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div>
            <p className="text-xs font-mono tracking-wider text-silksky">
              SPF42 PA++ · 21mm Super Sleek Cushion
            </p>

            <h1 className="text-2xl sm:text-4xl font-bold text-deepslate tracking-tight leading-tight mt-2 text-balance">
              실크 스킨 레이어 쿠션
            </h1>
            <p className="font-serif italic text-lg sm:text-xl text-coolgray mt-1">
              Silk Skin Layer Cushion
            </p>
            <p className="text-[11px] font-mono text-silksky tracking-wide mt-2">
              #초슬림결커버 &nbsp; #실크매트 &nbsp; #숨쉬는쿠션
            </p>

            <p className="text-sm text-coolgray leading-relaxed mt-3.5">
              <strong className="font-semibold text-deepslate">새로운 센서리 — </strong>
              베이스 전문가 에스쁘아가 제안하는 온전히 새로워진 실크. 가볍게 스며드는 초슬림 레이어로 공들인 듯 매끈하게 완성되는 결 커버를 경험하세요.
            </p>

            <div className="flex items-baseline justify-between border-y border-coolsky py-4 my-5">
              <span className="text-2xl sm:text-3xl font-bold text-deepslate tracking-tight tabular-nums">
                ₩ 40,000
              </span>
              <span className="text-xs font-mono text-coolgray tabular-nums">
                13g × 2ea (본품+리필)
              </span>
            </div>

            {/* 7 Shade Chips */}
            <div>
              <div className="flex items-baseline justify-between mb-2.5">
                <span className="text-xs font-medium text-coolgray">컬러 선택</span>
                <div className="flex items-baseline gap-2">
                  {selectedShade.isNew && (
                    <span className="text-[10px] font-mono font-semibold text-silksky">NEW</span>
                  )}
                  <span className="text-sm sm:text-base font-bold text-deepslate">{selectedShade.name}</span>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 sm:gap-2" role="radiogroup" aria-label="쉐이드 선택">
                {SHADES.map((shade) => {
                  const isActive = shade.id === selectedShade.id;
                  return (
                    <button
                      key={shade.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      aria-label={shade.name}
                      onClick={() => onSelectShade(shade.id)}
                      className="group min-w-0 w-full flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepslate"
                    >
                      <span className={`color-chip-rect w-full h-8 sm:h-9 block ${isActive ? 'active' : ''}`}>
                        <span
                          className="block w-full h-full border border-black/15"
                          style={{ backgroundColor: shade.hex }}
                        />
                      </span>
                      <span
                        className={`text-[10px] sm:text-[11px] font-mono tabular-nums whitespace-nowrap ${
                          isActive ? 'font-bold text-deepslate' : 'text-subtlegray group-hover:text-deepslate'
                        }`}
                      >
                        {shade.id}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Minimal Unboxed Swatch Readout */}
              <div className="flex items-center justify-between gap-4 py-3.5 mt-3 border-b border-coolsky">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-8 h-8 shrink-0 border border-black/15"
                    style={{ backgroundColor: selectedShade.hex }}
                  />
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <p className="text-sm font-bold text-deepslate whitespace-nowrap">{selectedShade.name}</p>
                      <span className="text-[11px] font-mono text-subtlegray uppercase tracking-wider truncate">
                        {selectedShade.eng}
                      </span>
                    </div>
                    <p className="text-xs text-coolgray truncate">{selectedShade.tone}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onJumpToColor}
                  className="text-xs font-semibold text-deepslate underline underline-offset-4 hover:text-silksky cursor-pointer whitespace-nowrap shrink-0"
                >
                  발색 비교 ↓
                </button>
              </div>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={onOpenBuyModal}
              className="w-full py-4 bg-deepslate text-white text-xs font-bold tracking-[0.22em] uppercase hover:bg-silksky hover:text-deepslate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepslate"
            >
              BUY NOW
            </button>
            <p className="text-[11px] text-subtlegray text-center mt-2.5">
              에스쁘아 공식몰 · 올리브영 · 네이버 브랜드스토어 구매 가능
            </p>
          </div>
        </div>
      </div>

      {/* Galaxy-style 4-Pillar Key Highlights Quick-Jump Strip */}
      <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-coolsky border border-coolsky">
        {[
          { code: '01 · 21mm', title: '초슬림 폼팩터', desc: '자사 최슬림 결커버 용기', href: '#design' },
          { code: '02 · 96.6%', title: '숨 쉬는 통기성', desc: '초슬림 메쉬 밀착 레이어', href: '#tech' },
          { code: '03 · 24H', title: 'TONE LOCK™', desc: '다크닝 없는 상앗빛 컬러', href: '#tech' },
          { code: '04 · 7 SHADES', title: 'AP GRID 컬러', desc: '내 피부 맞춤 10초 추천', href: '#match' },
        ].map((item) => (
          <a
            key={item.code}
            href={item.href}
            className="bg-white hover:bg-icymist/70 px-4 sm:px-5 py-4 flex flex-col justify-between gap-1.5 transition-colors group"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-silksky font-semibold">{item.code}</span>
              <span className="text-xs text-coolgray group-hover:text-deepslate group-hover:translate-y-0.5 transition-transform">
                ↓
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-deepslate">{item.title}</p>
              <p className="text-[11px] text-coolgray mt-0.5">{item.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
