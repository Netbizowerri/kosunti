import { ReactNode, useCallback, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'motion/react';
import Lenis from 'lenis';
import Navbar from './Navbar';
import Footer from './Footer';
import CookieConsentBanner from './CookieConsentBanner';
import { BackToTopButton, EASE_OUT_QUINT } from './MotionPrimitives';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const hasMountedRef = useRef(false);

  // Initialize buttery smooth inertia scrolling on pointer/wheel devices (respects reduced motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll position immediately and resync Lenis dimensions on route change
  useEffect(() => {
    hasMountedRef.current = true;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    const resizeRaf = window.requestAnimationFrame(() => {
      lenisRef.current?.resize();
    });
    return () => window.cancelAnimationFrame(resizeRaf);
  }, [location.pathname]);

  const handleScrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.85 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-pattern-archival-grid flex min-h-screen w-full flex-col overflow-x-clip text-[#171917]">
        <Navbar />
        <main className="w-full min-w-0 flex-1">
          <motion.div
            key={location.pathname}
            initial={hasMountedRef.current ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: EASE_OUT_QUINT }}
          >
            {children}
          </motion.div>
        </main>
        <Footer />
        <BackToTopButton onScrollTop={handleScrollToTop} />
        <CookieConsentBanner />
      </div>
    </MotionConfig>
  );
}
