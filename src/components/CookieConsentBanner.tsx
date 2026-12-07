import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT_QUINT } from './MotionPrimitives';

export const COOKIE_CONSENT_STORAGE_KEY = 'kif_cookie_consent_v1';

export interface CookiePreferences {
  essential: true;
  functional: boolean;
  analytics: boolean;
  updatedAt: string;
}

export function readCookiePreferences(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.functional === 'boolean' && typeof parsed.analytics === 'boolean') {
      return {
        essential: true,
        functional: parsed.functional,
        analytics: parsed.analytics,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCookiePreferences(prefs: CookiePreferences): void {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(prefs));
    window.dispatchEvent(new Event('kif-cookie-consent-updated'));
  } catch {
    // Ignore storage quota or private-mode restrictions gracefully
  }
}

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = readCookiePreferences();
    if (!existing) {
      setVisible(true);
    }

    function handleUpdate() {
      if (readCookiePreferences()) {
        setVisible(false);
      }
    }
    window.addEventListener('kif-cookie-consent-updated', handleUpdate);
    return () =>
      window.removeEventListener('kif-cookie-consent-updated', handleUpdate);
  }, []);

  function handleDecision(acceptOptional: boolean) {
    saveCookiePreferences({
      essential: true,
      functional: acceptOptional,
      analytics: acceptOptional,
      updatedAt: new Date().toISOString(),
    });
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-label="Cookie and privacy notice"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
          className="fixed bottom-4 left-4 right-4 z-40 max-w-md border border-[#E2DDD3] bg-[#FBF9F5]/98 p-4 shadow-lg backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-auto sm:p-5"
        >
          <p className="text-xs font-semibold text-[#171917]">
            Privacy &amp; Cookie Notice (NDPA 2023)
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#4A4E4A]">
            Koseunti Impact Foundation uses strictly necessary browser storage
            for secure navigation and optional preferences to remember settings.
            We never sell data or run ad trackers. Read our{' '}
            <Link
              to="/privacy-policy"
              className="font-medium text-[#14532D] underline"
            >
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link
              to="/cookie-policy"
              className="font-medium text-[#14532D] underline"
            >
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleDecision(true)}
              className="interactive-btn min-h-[36px] rounded-sm bg-[#14532D] px-3.5 py-1.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#0F3F22]"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => handleDecision(false)}
              className="interactive-btn-ghost min-h-[36px] rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#171917] hover:bg-[#F3EFE8]"
            >
              Essential Only
            </button>
            <Link
              to="/cookie-policy"
              className="ml-auto text-xs font-medium text-[#4A4E4A] hover:text-[#14532D] hover:underline"
            >
              Manage
            </Link>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
