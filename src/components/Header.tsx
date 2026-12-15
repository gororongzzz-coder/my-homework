import { useEffect, useState } from 'react';

interface HeaderProps {
  onOpenBuyModal: () => void;
}

const NAV_ITEMS = [
  { href: '#cocreation', label: 'Co-Creation' },
  { href: '#design', label: 'Design' },
  { href: '#tech', label: 'Tech' },
  { href: '#color', label: 'Color' },
  { href: '#artist-tip', label: 'Finish' },
  { href: '#match', label: 'My Match' },
  { href: '#lineup', label: 'Line-up' },
];

export default function Header({ onOpenBuyModal }: HeaderProps) {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      setScrollPct(pct);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  return (
    <header className="editorial-nav fixed top-0 left-0 right-0 z-40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-6">
        <a
          href="#overview"
          className="text-2xl font-bold tracking-tight text-deepslate hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deepslate"
        >
          espoir
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-xs font-medium tracking-wider uppercase text-coolgray"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-deepslate hover:underline underline-offset-4 transition-colors py-1 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deepslate"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onOpenBuyModal}
          className="px-5 py-2.5 bg-deepslate text-white text-xs font-semibold tracking-widest uppercase hover:bg-silksky hover:text-deepslate transition-colors rounded-[1px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepslate"
        >
          BUY NOW
        </button>
      </div>

      {/* Galaxy-style Precision Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-coolsky/40 overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-deepslate transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>
    </header>
  );
}
