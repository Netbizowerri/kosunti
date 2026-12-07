import LegalDocumentLayout from '../components/LegalDocumentLayout';
import { LEGAL_PAGES, TERMS_SECTIONS } from '../data/legalData';

const pageMeta = LEGAL_PAGES.find((p) => p.id === 'terms-of-use')!;

export default function TermsOfUsePage() {
  return (
    <LegalDocumentLayout
      page={pageMeta}
      sections={TERMS_SECTIONS}
      contactEmail="koseuntiimpactfoundation@gmail.com"
      contactLabel="Legal & Institutional Notices"
    >
      <div className="border border-[#E2DDD3] bg-[#FBF9F5] p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
          Key Website Terms Summary
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#E2DDD3] pt-4 sm:grid-cols-3">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#14532D]">JURISDICTION</p>
            <p className="mt-1 text-xs font-semibold text-[#171917]">
              Federal Republic of Nigeria
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A4E4A]">
              Governed by Nigerian law, including the Copyright Act 2022 and
              Cybercrimes Act.
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#14532D]">OFFICIAL CHANNELS</p>
            <p className="mt-1 text-xs font-semibold text-[#171917]">
              Verified Fundraising Only
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A4E4A]">
              Donations should only be remitted to officially published
              Foundation accounts.
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#14532D]">AWARENESS</p>
            <p className="mt-1 text-xs font-semibold text-[#171917]">
              Informational Content
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A4E4A]">
              Health, education, and welfare content is for humanitarian
              awareness, not clinical or legal advice.
            </p>
          </div>
        </div>
      </div>
    </LegalDocumentLayout>
  );
}
