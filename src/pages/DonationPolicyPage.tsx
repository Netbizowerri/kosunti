import { Link } from 'react-router-dom';
import LegalDocumentLayout from '../components/LegalDocumentLayout';
import { DONATION_SECTIONS, LEGAL_PAGES } from '../data/legalData';

const pageMeta = LEGAL_PAGES.find((p) => p.id === 'donation-policy')!;

export default function DonationPolicyPage() {
  return (
    <LegalDocumentLayout
      page={pageMeta}
      sections={DONATION_SECTIONS}
      contactEmail="koseuntiimpactfoundation@gmail.com"
      contactLabel="Finance, Receipts & Refund Desk"
    >
      <div className="border border-[#E2DDD3] bg-[#FBF9F5] p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
          Financial Integrity &amp; Donor Protections
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#E2DDD3] pt-4 sm:grid-cols-3">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#14532D]">SCUML · MLPPA 2022</p>
            <p className="mt-1 text-xs font-semibold text-[#171917]">
              AML / CFT Compliance
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A4E4A]">
              Full adherence to Nigerian anti-money laundering and counter-terror
              financing standards for NGOs.
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#14532D]">14 CALENDAR DAYS</p>
            <p className="mt-1 text-xs font-semibold text-[#171917]">
              Error Refund Window
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A4E4A]">
              Duplicate or accidental amount errors are reviewed promptly and
              reversed to the original source account.
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#14532D]">RING-FENCED</p>
            <p className="mt-1 text-xs font-semibold text-[#171917]">
              Programme Designation
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A4E4A]">
              Gifts designated to a specific pillar are allocated strictly to
              that programme.{' '}
              <Link
                to="/donate"
                className="font-semibold text-[#14532D] underline"
              >
                Visit Donate
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </LegalDocumentLayout>
  );
}
