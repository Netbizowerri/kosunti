import { useEffect, useId, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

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

/**
 * Non-blocking consent notice. The user keeps working in the page while it is
 * open, so this is a `popover="manual"` panel rather than a modal dialog — and
 * because it is not a `<dialog>` element it carries `role="dialog"` explicitly,
 * with a visible close button and Escape handling that a native modal provides
 * for free.
 */
export default function CookieConsentBanner() {
  const uid = useId();
  const titleId = `${uid}-title`;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const existing = readCookiePreferences();
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (existing) return;

    // Feature-detect rather than load a polyfill unconditionally.
    if ('popover' in HTMLElement.prototype) dialog.showPopover();
    else dialog.removeAttribute('hidden');
    closeRef.current?.focus();

    function handleUpdate() {
      if (!readCookiePreferences()) return;
      hide();
    }

    window.addEventListener('kif-cookie-consent-updated', handleUpdate);
    return () =>
      window.removeEventListener('kif-cookie-consent-updated', handleUpdate);
  }, []);

  function hide(): void {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('popover' in HTMLElement.prototype && dialog.matches(':popover-open')) {
      dialog.hidePopover();
    } else {
      dialog.setAttribute('hidden', '');
    }
  }

  function handleDecision(acceptOptional: boolean) {
    saveCookiePreferences({
      essential: true,
      functional: acceptOptional,
      analytics: acceptOptional,
      updatedAt: new Date().toISOString(),
    });
    hide();
  }

  return (
    <div
      ref={dialogRef}
      id={`${uid}-consent`}
      role="dialog"
      aria-labelledby={titleId}
      aria-describedby={`${uid}-body`}
      popover="manual"
      onKeyDown={(event) => {
        if (event.key === 'Escape') handleDecision(false);
      }}
      className="cookie-banner fixed bottom-4 left-4 right-4 z-40 max-w-md border border-[#E2DDD3] bg-[#FBF9F5]/98 p-4 shadow-lg backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-auto sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <p id={titleId} className="text-xs font-semibold text-[#171917]">
          Privacy &amp; Cookie Notice (NDPA 2023)
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={() => handleDecision(false)}
          aria-label="Dismiss cookie notice"
          className="interactive-btn-ghost -mt-1 -mr-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-[#4A4E4A] hover:bg-[#F3EFE8] hover:text-[#171917]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p
        id={`${uid}-body`}
        className="mt-1.5 text-xs leading-relaxed text-[#4A4E4A]"
      >
        Koseunti Impact Foundation uses strictly necessary browser storage for
        secure navigation and optional preferences to remember settings. We never
        sell data or run ad trackers. Read our{' '}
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
    </div>
  );
}