import { useState } from 'react';
import { LINEUP_PRODUCTS, type LineupKey } from '../data/productData';
import { Reveal } from './MotionPrimitives';

export default function LineupSection() {
  const [selectedKey, setSelectedKey] = useState<LineupKey>('silk');
  const activeProduct = LINEUP_PRODUCTS.find((p) => p.key === selectedKey) ?? LINEUP_PRODUCTS[0];

  return (
    <section id="lineup" className="py-12 lg:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <Reveal className="mb-7 sm:mb-8">
        <span className="text-xs font-mono tracking-wider text-silksky">
          06. espoir Cushion Line-up
        </span>
        <h2 className="text-2xl sm:text-4xl font-bold text-deepslate tracking-tight mt-1.5 leading-snug text-balance">
          커버와 광채로 한눈에 비교하는
          <br />
          <span className="font-serif italic font-normal text-silksky">Cushion Foundation Line-up</span>
        </h2>
      </Reveal>

      <Reveal delayMs={90} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Interactive 4-Quadrant Chart with Real Cutout Compacts */}
        <div className="lg:col-span-6 editorial-surface p-5 sm:p-8 flex flex-col justify-between">
          <div className="relative w-full h-[300px] sm:h-[380px]">
            <div className="absolute left-1/2 top-5 bottom-5 w-px bg-coolsky" />
            <div className="absolute top-1/2 left-3 right-3 h-px bg-coolsky" />

            <span className="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] sm:text-[11px] font-mono font-bold text-coolgray whitespace-nowrap">
              GLOW
            </span>
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] sm:text-[11px] font-mono font-bold text-coolgray whitespace-nowrap">
              MATTE
            </span>
            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[10px] sm:text-[11px] font-mono font-bold text-coolgray bg-white/95 pr-1.5 whitespace-nowrap">
              <span className="sm:hidden">LOW</span>
              <span className="hidden sm:inline">LOW COVERAGE</span>
            </span>
            <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] sm:text-[11px] font-mono font-bold text-coolgray bg-white/95 pl-1.5 whitespace-nowrap">
              <span className="sm:hidden">HIGH</span>
              <span className="hidden sm:inline">HIGH COVERAGE</span>
            </span>

            {LINEUP_PRODUCTS.map((product) => {
              const isSelected = product.key === selectedKey;
              return (
                <button
                  key={product.key}
                  type="button"
                  onClick={() => setSelectedKey(product.key)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer focus-visible:outline-2 focus-visible:outline-deepslate ${
                    isSelected ? 'z-30' : product.isHero ? 'z-20' : 'z-10'
                  }`}
                  style={{ left: product.pos.left, top: product.pos.top }}
                >
                  <span
                    className={`relative rounded-full transition-transform duration-200 ${
                      isSelected ? 'scale-110 ring-2 ring-deepslate ring-offset-2 ring-offset-white' : 'group-hover:scale-105'
                    }`}
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className={`${
                        product.isHero ? 'w-12 h-12 sm:w-16 sm:h-16' : 'w-10 h-10 sm:w-14 sm:h-14'
                      } object-contain drop-shadow-[0_6px_12px_rgba(24,32,40,0.18)]`}
                    />
                  </span>
                  <span
                    className={`text-[10px] sm:text-[11px] mt-1.5 whitespace-nowrap px-1.5 py-0.5 border transition-colors ${
                      isSelected
                        ? 'font-bold bg-deepslate text-white border-deepslate'
                        : product.isHero
                          ? 'font-bold bg-icymist text-deepslate border-coolsky'
                          : 'bg-white/90 text-coolgray border-transparent group-hover:text-deepslate'
                    }`}
                  >
                    {product.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-coolsky pt-3.5 mt-3.5 flex items-center justify-between text-xs gap-2">
            <span className="text-coolgray whitespace-nowrap">선택 제품</span>
            <span className="font-bold text-deepslate text-right whitespace-nowrap">
              {activeProduct.name} · {activeProduct.finish}
            </span>
          </div>
        </div>

        {/* Right: Clean Mobile List (<sm) + Desktop Table (sm+) */}
        <div className="lg:col-span-6 editorial-surface overflow-hidden">
          <div className="sm:hidden divide-y divide-coolsky">
            {LINEUP_PRODUCTS.map((product) => {
              const isSelected = product.key === selectedKey;
              return (
                <button
                  key={product.key}
                  type="button"
                  onClick={() => setSelectedKey(product.key)}
                  className={`w-full p-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected ? 'bg-icymist' : product.isHero ? 'bg-porcelain' : 'bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={product.imageUrl}
                      alt=""
                      aria-hidden="true"
                      className="w-10 h-10 object-contain shrink-0 drop-shadow-[0_3px_6px_rgba(24,32,40,0.14)]"
                    />
                    <div className="min-w-0">
                      <span
                        className={`text-sm ${isSelected ? 'font-bold text-deepslate' : 'font-semibold text-coolgray'}`}
                      >
                        {product.name}
                      </span>
                      <p className="text-xs text-coolgray mt-0.5">{product.keyPoint}</p>
                    </div>
                  </div>
                  <span
                    className={`text-xs whitespace-nowrap shrink-0 ${
                      isSelected ? 'font-bold text-deepslate' : 'text-coolgray'
                    }`}
                  >
                    {product.finish}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hidden sm:block overflow-x-auto h-full">
            <table className="w-full text-left border-collapse text-xs sm:text-sm h-full">
              <thead>
                <tr className="border-b border-coolsky bg-porcelain text-[11px] font-mono uppercase text-coolgray">
                  <th className="py-3.5 px-4 whitespace-nowrap">Product</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Key Point</th>
                  <th className="py-3.5 px-4 text-right whitespace-nowrap">Finish</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-coolsky">
                {LINEUP_PRODUCTS.map((product) => {
                  const isSelected = product.key === selectedKey;
                  return (
                    <tr
                      key={product.key}
                      onClick={() => setSelectedKey(product.key)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-icymist'
                          : product.isHero
                            ? 'bg-porcelain hover:bg-icymist/70'
                            : 'hover:bg-porcelain'
                      }`}
                    >
                      <td
                        className={`py-3.5 px-4 whitespace-nowrap ${
                          isSelected ? 'font-bold text-deepslate' : 'font-semibold text-coolgray'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={product.imageUrl}
                            alt=""
                            aria-hidden="true"
                            className="w-8 h-8 object-contain shrink-0 drop-shadow-[0_3px_5px_rgba(24,32,40,0.14)]"
                          />
                          <span>{product.name}</span>
                        </div>
                      </td>
                      <td className={`py-3.5 px-4 ${isSelected ? 'text-deepslate font-medium' : 'text-coolgray'}`}>
                        {product.keyPoint}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-right whitespace-nowrap ${
                          isSelected ? 'font-bold text-deepslate' : 'text-coolgray'
                        }`}
                      >
                        {product.finish}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
