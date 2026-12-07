import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import LegalDocumentLayout from '../components/LegalDocumentLayout';
import {
  COOKIE_CONSENT_STORAGE_KEY,
  CookiePreferences,
  readCookiePreferences,
  saveCookiePreferences,
} from '../components/CookieConsentBanner';
import { COOKIE_SECTIONS, LEGAL_PAGES } from '../data/legalData';

const pageMeta = LEGAL_PAGES.find((p) => p.id === 'cookie-policy')!;

export default function CookiePolicyPage() {
  const [functional, setFunctional] = useState(true);
  const [analytics, setAnalytics] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const existing = readCookiePreferences();
    if (existing) {
      setFunctional(existing.functional);
      setAnalytics(existing.analytics);
    }
  }, []);

  function handleSave(next: CookiePreferences) {
    saveCookiePreferences(next);
    setFunctional(next.functional);
    setAnalytics(next.analytics);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  }

  return (
    <LegalDocumentLayout
      page={pageMeta}
      sections={COOKIE_SECTIONS}
      contactEmail="koseuntiimpactfoundation@gmail.com"
      contactLabel="Digital Privacy & Cookie Enquiries"
    >
      {/* Interactive Cookie & Storage Preference Manager */}
      <div className="border border-[#E2DDD3] bg-[#FBF9F5] p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
              Preference Manager
            </p>
            <h2 className="mt-1 font-serif text-xl font-semibold text-[#171917]">
              Manage Your Cookie &amp; Storage Settings
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#6D716C]">
            Key: {COOKIE_CONSENT_STORAGE_KEY}
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-[#4A4E4A]">
          Adjust optional browser storage preferences below. Your selection is
          stored locally on your device and never shared with ad networks.
        </p>

        <div className="mt-5 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3]">
          {/* Strictly Necessary */}
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 pr-2">
              <p className="text-sm font-semibold text-[#171917]">
                Strictly Necessary &amp; Security
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6D716C]">
                Essential for navigation, form integrity, and storing your
                consent preference. Always enabled.
              </p>
            </div>
            <span className="shrink-0 font-mono text-xs font-medium text-[#14532D]">
              Always Active
            </span>
          </div>

          {/* Functional */}
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 pr-2">
              <label
                htmlFor="cookie-functional-toggle"
                className="text-sm font-semibold text-[#171917]"
              >
                Functional &amp; Interface Preferences
              </label>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6D716C]">
                Remembers interface convenience settings such as currency
                selection on the Donate page.
              </p>
            </div>
            <label className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 text-xs font-medium text-[#171917]">
              <input
                id="cookie-functional-toggle"
                type="checkbox"
                checked={functional}
                onChange={(e) => setFunctional(e.target.checked)}
                className="h-4 w-4 accent-[#14532D]"
              />
              <span>{functional ? 'Enabled' : 'Disabled'}</span>
            </label>
          </div>

          {/* Aggregated Analytics */}
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 pr-2">
              <label
                htmlFor="cookie-analytics-toggle"
                className="text-sm font-semibold text-[#171917]"
              >
                Aggregated Performance Insights
              </label>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6D716C]">
                Anonymous page-performance metrics to keep our website fast on
                Nigerian mobile networks.
              </p>
            </div>
            <label className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 text-xs font-medium text-[#171917]">
              <input
                id="cookie-analytics-toggle"
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="h-4 w-4 accent-[#14532D]"
              />
              <span>{analytics ? 'Enabled' : 'Disabled'}</span>
            </label>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() =>
                handleSave({
                  essential: true,
                  functional,
                  analytics,
                  updatedAt: new Date().toISOString(),
                })
              }
              className="interactive-btn min-h-[42px] rounded-sm bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#0F3F22]"
            >
              Save My Preferences
            </button>
            <button
              type="button"
              onClick={() =>
                handleSave({
                  essential: true,
                  functional: false,
                  analytics: false,
                  updatedAt: new Date().toISOString(),
                })
              }
              className="interactive-btn-ghost min-h-[42px] rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#171917] hover:bg-[#F3EFE8]"
            >
              Essential Only
            </button>
          </div>

          {savedNotice && (
            <p
              role="status"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Preferences saved on this device.</span>
            </p>
          )}
        </div>
      </div>
    </LegalDocumentLayout>
  );
}
