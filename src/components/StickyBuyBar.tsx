import { SHADES, type ShadeOption } from '../data/productData';

interface StickyBuyBarProps {
  visible: boolean;
  selectedShade: ShadeOption;
  onSelectShade: (id: string) => void;
  onOpenBuyModal: () => void;
}

export default function StickyBuyBar({
  visible,
  selectedShade,
  onSelectShade,
  onOpenBuyModal,
}: StickyBuyBarProps) {
  return (
    <div
      aria-hidden={!visible}
      className={`fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-deepslate/20 transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-[110%]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <span
            className="w-5 h-5 border border-black/15 shrink-0"
            style={{ backgroundColor: selectedShade.hex }}
          />
          <div className="hidden sm:block truncate">
            <p className="text-xs font-bold text-deepslate truncate">실크 스킨 레이어 쿠션 SPF42 PA++</p>
            <p className="text-[11px] font-mono text-coolgray tabular-nums">₩ 40,000</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
          <select
            aria-label="쉐이드 선택"
            value={selectedShade.id}
            onChange={(e) => onSelectShade(e.target.value)}
            className="h-9 sm:h-10 flex-1 sm:flex-initial min-w-0 px-2.5 sm:px-3 text-xs font-semibold text-deepslate bg-porcelain border border-coolsky rounded-none focus:outline-none focus:border-deepslate cursor-pointer"
          >
            {SHADES.map((shade) => (
              <option key={shade.id} value={shade.id}>
                {shade.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onOpenBuyModal}
            className="h-9 sm:h-10 px-4 sm:px-6 bg-deepslate text-white text-xs font-bold tracking-widest uppercase hover:bg-silksky hover:text-deepslate transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          >
            BUY NOW
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hidden sm:inline-flex items-center justify-center h-10 px-3 border border-coolsky text-xs font-mono text-coolgray hover:border-deepslate hover:text-deepslate transition-colors shrink-0 cursor-pointer whitespace-nowrap"
            aria-label="맨 위로"
          >
            TOP ↑
          </button>
        </div>
      </div>
    </div>
  );
}
