import { useCallback, useEffect, useState } from 'react';
import { Navigation } from './components/Navigation';
import { Preloader } from './components/Preloader';
import { ProgressIndicator } from './components/ProgressIndicator';
import { FloatingTelegramCta } from './components/TelegramCta';
import { HeroSection } from './components/HeroSection';
import { GamblingCycle } from './components/GamblingCycle';
import { MarketComparison } from './components/MarketComparison';
import { AnalysisApproach } from './components/AnalysisApproach';
import { AboutAnalyst } from './components/AboutAnalyst';
import { TransparencySection } from './components/TransparencySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { usePrefersReducedMotion, useScrollAnimations } from './hooks/useScrollAnimations';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = usePrefersReducedMotion();
  useScrollAnimations(loaded);
  const lenisRef = useSmoothScroll(loaded && !menuOpen);

  const handleLoaded = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    const shouldLock = !loaded || menuOpen;
    document.documentElement.style.overflow = shouldLock ? 'hidden' : '';
    document.body.style.overflow = shouldLock ? 'hidden' : '';

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [loaded, menuOpen]);

  const scrollToTarget = useCallback(
    (href: string) => {
      const lenis = lenisRef.current;

      if (href === '#top') {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.6 });
        } else {
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        }
        return;
      }

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      if (lenis) {
        lenis.scrollTo(target, { duration: 1.7, offset: 0 });
      } else {
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [lenisRef, reduced],
  );

  const handleNavigate = useCallback(
    (href: string) => {
      if (menuOpen) {
        setMenuOpen(false);
        window.setTimeout(() => scrollToTarget(href), reduced ? 0 : 760);
        return;
      }
      scrollToTarget(href);
    },
    [menuOpen, reduced, scrollToTarget],
  );

  return (
    <>
      <a
        href="#chapter-01"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest2 focus:text-ink"
      >
        Skip to content
      </a>

      <Navigation open={menuOpen} onOpenChange={setMenuOpen} onNavigate={handleNavigate} />
      <ProgressIndicator onNavigate={handleNavigate} />
      <FloatingTelegramCta loaded={loaded} />

      <main id="main-content">
      <HeroSection loaded={loaded} />
      <GamblingCycle />
        <MarketComparison />
        <AnalysisApproach />
        <AboutAnalyst />
        <TransparencySection />
        <ContactSection />
      </main>

      <Footer onNavigate={handleNavigate} />

      <div
        className="grain-overlay pointer-events-none fixed inset-0 z-[45] opacity-[0.045] mix-blend-overlay"
        aria-hidden="true"
      />

      <Preloader onComplete={handleLoaded} />
    </>
  );
}
