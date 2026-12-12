import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { WebGLSilkLoader } from './components/WebGLSilkLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ScrollRevealStory } from './components/ScrollRevealStory';
import { VivantArchStrip } from './components/VivantArchStrip';
import { ConcaveProjectCarousel } from './components/ConcaveProjectCarousel';
import { ExpandGallerySection } from './components/ExpandGallerySection';
import { Skiper29Showcase } from './components/Skiper29Showcase';
import { EveningDarkSection } from './components/EveningDarkSection';
import { ClosingSheetFooter } from './components/ClosingSheetFooter';
import { MuseBotCompanion } from './components/MuseBotCompanion';
import { ScrollProgressRail } from './components/ScrollProgressRail';

export function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {!loaded && <WebGLSilkLoader onDone={() => setLoaded(true)} />}
      <ScrollProgressRail />
      <MuseBotCompanion />

      <Navbar />

      <main>
        <HeroSection />
        <ScrollRevealStory />
        <VivantArchStrip />
        <ConcaveProjectCarousel />
        <ExpandGallerySection />
        <Skiper29Showcase />
        <EveningDarkSection />
      </main>

      <ClosingSheetFooter />

      {/* Skiper41 Progressive Edge Blur */}
      <div className="progressive-blur-bottom" aria-hidden="true" />
    </>
  );
}

export default App;
