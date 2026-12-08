import { ReactNode, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export const EASE_OUT_QUINT = [0.23, 1, 0.32, 1] as const;
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 460,
  damping: 36,
  mass: 0.8,
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 14,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.46,
        delay,
        ease: EASE_OUT_QUINT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.055,
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.42,
            ease: EASE_OUT_QUINT,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Reading-progress hairline. Driven natively by `animation-timeline: scroll()`
 * in supporting browsers (see index.css); the listener below only runs where
 * scroll-driven animations are unsupported and the user has no reduced-motion
 * preference. Decorative, so it is hidden from assistive technology.
 */
export function ScrollProgressBar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (CSS.supports('animation-timeline', 'scroll()')) return;
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

    const el = ref.current;
    if (!el) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      el.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="scroll-progress-bar pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-[#14532D]"
    />
  );
}

/**
 * Appears once the page header has scrolled out of view. Uses an
 * IntersectionObserver rather than a scroll listener so it never re-renders on
 * every scroll frame.
 */
export function BackToTopButton({
  onScrollTop,
  sentinelId,
}: {
  onScrollTop: () => void;
  /** id of the element whose exit from the viewport reveals the button. */
  sentinelId?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = sentinelId ? document.getElementById(sentinelId) : null;
    if (!target) {
      setVisible(window.scrollY > 520);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry ? !entry.isIntersecting : false),
      { rootMargin: '-520px 0px 0px 0px' },
    );
    observer.observe(target);

    return () => observer.disconnect();
  }, [sentinelId]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll back to top"
          onClick={onScrollTop}
          initial={{ opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.92 }}
          transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
          className="interactive-btn fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E2DDD3] bg-[#FBF9F5]/95 text-[#14532D] shadow-md backdrop-blur-sm hover:border-[#14532D] hover:bg-[#FFFFFF]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

