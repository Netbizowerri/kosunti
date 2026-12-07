import LegalDocumentLayout from '../components/LegalDocumentLayout';
import { LEGAL_PAGES, SAFEGUARDING_SECTIONS } from '../data/legalData';

const pageMeta = LEGAL_PAGES.find((p) => p.id === 'safeguarding-policy')!;

export default function SafeguardingPolicyPage() {
  return (
    <LegalDocumentLayout
      page={pageMeta}
      sections={SAFEGUARDING_SECTIONS}
      contactEmail="koseuntiimpactfoundation@gmail.com"
      contactLabel="Confidential Safeguarding Desk"
    >
      <div className="border border-[#E2DDD3] bg-[#FBF9F5] p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
          Confidential Safeguarding &amp; Protection Reporting
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
          Every child, woman, elderly resident, and inmate reached through
          Koseunti Impact Foundation has the absolute right to safety and
          dignity. If you witness or suspect abuse, exploitation, or misconduct
          connected to any Foundation outreach in Lagos or Ogun State, report it
          confidentially right away.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#E2DDD3] pt-4 sm:grid-cols-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#171917]">
              Foundation Safeguarding Lead
            </p>
            <p className="mt-1 break-all font-mono text-xs font-medium text-[#14532D]">
              koseuntiimpactfoundation@gmail.com
            </p>
            <p className="mt-1 text-xs text-[#6D716C]">
              Confidential review · Zero retaliation for good-faith reports
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#171917]">
              Immediate Danger in Nigeria
            </p>
            <p className="mt-1 font-mono text-xs font-medium text-[#171917]">
              Lagos Emergency: 112 / 767 · Lagos DSVA: 08000 333 333
            </p>
            <p className="mt-1 text-xs text-[#6D716C]">
              Contact emergency services immediately where a child or adult is
              in imminent physical danger.
            </p>
          </div>
        </div>
      </div>
    </LegalDocumentLayout>
  );
}
