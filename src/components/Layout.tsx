import { ReactNode, useCallback, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'motion/react';
import Navbar from './Navbar';
import Footer from './Footer';
import CookieConsentBanner from './CookieConsentBanner';
import { BackToTopButton, EASE_OUT_QUINT } from './MotionPrimitives';
import { usePageMeta } from '../utils/usePageMeta';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const hasMountedRef = useRef(false);
  const mainRef = useRef<HTMLElement>(null);

  // Per-route <title>, meta description, canonical URL, social tags and JSON-LD.
  usePageMeta();

  // Reset scroll and route programmatic focus to the new page heading.
  // Without this, keyboard and assistive-technology users keep focus on a
  // control that no longer exists after an SPA navigation.
  useEffect(() => {
    const isFirstRender = !hasMountedRef.current;
    hasMountedRef.current = true;

    window.scrollTo({ top: 0, behavior: 'instant' });

    if (isFirstRender) return;

    // Let the new view paint before moving focus, so the announcement lands on
    // rendered content rather than a blank frame.
    const raf = window.requestAnimationFrame(() => {
      const heading = mainRef.current?.querySelector<HTMLElement>('h1');
      if (!heading) return;

      if (!heading.hasAttribute('tabindex')) {
        heading.setAttribute('tabindex', '-1');
      }
      // Suppress the browser's scroll-into-view so the reset above survives.
      heading.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(raf);
  }, [location.pathname]);

  const handleScrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-pattern-archival-grid flex min-h-screen w-full flex-col overflow-x-clip text-[#171917]">
        {/* Sentinel whose exit from the viewport reveals the back-to-top button */}
        <div id="scroll-top-sentinel" aria-hidden="true" />
        <Navbar />
        <main ref={mainRef} id="main-content" className="w-full min-w-0 flex-1">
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
        <BackToTopButton onScrollTop={handleScrollToTop} sentinelId="scroll-top-sentinel" />
        <CookieConsentBanner />
      </div>
    </MotionConfig>
  );
}