import { useEffect, useState } from 'react';
import ArtistTipSection from './components/ArtistTipSection';
import BuyModal from './components/BuyModal';
import CoCreationSection from './components/CoCreationSection';
import ColorSection from './components/ColorSection';
import CursorMist from './components/CursorMist';
import DesignSection from './components/DesignSection';
import DetailsAndFooter from './components/DetailsAndFooter';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import LineupSection from './components/LineupSection';
import MySilkMatchSection from './components/MySilkMatchSection';
import SilkCanvas from './components/SilkCanvas';
import StickyBuyBar from './components/StickyBuyBar';
import TechSection from './components/TechSection';
import { SHADES } from './data/productData';

export default function App() {
  const [selectedShadeId, setSelectedShadeId] = useState<string>('20.5');
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const selectedShade = SHADES.find((s) => s.id === selectedShadeId) ?? SHADES[2];

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 520);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpToColor = () => {
    document.getElementById('color')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-porcelain text-deepslate relative">
      <SilkCanvas />
      <CursorMist shadeHex={selectedShade.hex} />

      <div className="relative z-10">
        <Header onOpenBuyModal={() => setBuyModalOpen(true)} />

        <main>
          <HeroSection
            selectedShade={selectedShade}
            onSelectShade={setSelectedShadeId}
            onJumpToColor={jumpToColor}
            onOpenBuyModal={() => setBuyModalOpen(true)}
          />

          <CoCreationSection />

          <DesignSection selectedShade={selectedShade} />

          <TechSection />

          <ColorSection selectedShade={selectedShade} onSelectShade={setSelectedShadeId} />

          <ArtistTipSection />

          <MySilkMatchSection
            selectedShade={selectedShade}
            onSelectShade={setSelectedShadeId}
            onOpenBuyWithShade={(id) => {
              setSelectedShadeId(id);
              setBuyModalOpen(true);
            }}
          />

          <LineupSection />

          <DetailsAndFooter onOpenBuyModal={() => setBuyModalOpen(true)} />
        </main>
      </div>

      <StickyBuyBar
        visible={showStickyBar}
        selectedShade={selectedShade}
        onSelectShade={setSelectedShadeId}
        onOpenBuyModal={() => setBuyModalOpen(true)}
      />

      <BuyModal
        open={buyModalOpen}
        selectedShade={selectedShade}
        onClose={() => setBuyModalOpen(false)}
      />
    </div>
  );
}
