import LegalDocumentLayout from '../components/LegalDocumentLayout';
import { LEGAL_PAGES, PRIVACY_SECTIONS } from '../data/legalData';

const pageMeta = LEGAL_PAGES.find((p) => p.id === 'privacy-policy')!;

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      page={pageMeta}
      sections={PRIVACY_SECTIONS}
      contactEmail="koseuntiimpactfoundation@gmail.com"
      contactLabel="Data Protection Desk (NDPA 2023)"
    >
      <div className="border border-[#E2DDD3] bg-[#FBF9F5] p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
          At-a-Glance Privacy Commitments
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#E2DDD3] pt-4 sm:grid-cols-3">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#14532D]">NDPA 2023</p>
            <p className="mt-1 text-xs font-semibold text-[#171917]">
              Nigerian Law Compliance
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A4E4A]">
              Aligned with the Nigeria Data Protection Act 2023 and NDPC
              oversight standards.
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#14532D]">ZERO SALE</p>
            <p className="mt-1 text-xs font-semibold text-[#171917]">
              No Commercial Data Selling
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A4E4A]">
              Donor, volunteer, and beneficiary records are never sold or traded
              to advertisers.
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#14532D]">30 DAYS</p>
            <p className="mt-1 text-xs font-semibold text-[#171917]">
              Data Subject Rights
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A4E4A]">
              Request access, correction, or erasure anytime via{' '}
              <span className="break-all font-medium text-[#171917]">
                koseuntiimpactfoundation@gmail.com
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </LegalDocumentLayout>
  );
}
