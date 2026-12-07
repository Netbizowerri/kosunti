import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LegalDocumentLayout from '../components/LegalDocumentLayout';
import { GOVERNANCE_SECTIONS, LEGAL_PAGES } from '../data/legalData';

const pageMeta = LEGAL_PAGES.find((p) => p.id === 'legal-governance')!;

const REGULATORY_MATRIX = [
  {
    authority: 'Corporate Affairs Commission (CAC)',
    statute: 'Companies and Allied Matters Act (CAMA) 2020 — Part F',
    scope:
      'Formal registration as Incorporated Trustees in Nigeria (2025), non-profit charitable objects, annual returns, and Board of Trustees governance.',
  },
  {
    authority: 'SCUML / EFCC',
    statute: 'Money Laundering (Prevention & Prohibition) Act 2022',
    scope:
      'NGO/NPO anti-money laundering and counter-terrorism financing (AML/CFT) compliance, donor KYC due diligence, and statutory threshold reporting.',
  },
  {
    authority: 'Nigeria Data Protection Commission (NDPC)',
    statute: 'Nigeria Data Protection Act (NDPA) 2023',
    scope:
      'Lawful processing of donor, volunteer, and beneficiary personal data, breach notification, cross-border safeguards, and data subject rights.',
  },
  {
    authority: 'Federal Inland Revenue Service (FIRS)',
    statute: 'Companies Income Tax Act (CITA) & Tax Compliance Laws',
    scope:
      'Non-profit tax compliance, charitable surplus non-distribution discipline, PAYE/WHT remittance where applicable, and official donation receipts.',
  },
  {
    authority: 'Lagos & Ogun State Statutory Bodies',
    statute: "Child's Rights Laws, VAPP Act 2015 & Correctional Service Act 2019",
    scope:
      'Child safeguarding during school support, ethical field health clinics, and authorised prison welfare outreach across Lagos and Ogun States.',
  },
];

export default function LegalGovernancePage() {
  const companionPolicies = LEGAL_PAGES.filter(
    (p) => p.id !== 'legal-governance'
  );

  return (
    <LegalDocumentLayout
      page={pageMeta}
      sections={GOVERNANCE_SECTIONS}
      contactEmail="koseuntiimpactfoundation@gmail.com"
      contactLabel="Governance & Compliance Desk"
    >
      {/* Regulatory Compliance Matrix Table */}
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
            Nigerian Regulatory Compliance Framework
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#4A4E4A]">
            Overview of the statutory authorities and legal frameworks governing
            Koseunti Impact Foundation’s charitable operations in Nigeria and
            online.
          </p>

          <div className="mt-4 overflow-x-auto border border-[#E2DDD3]">
            <table className="w-full min-w-[560px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E2DDD3] bg-[#F3EFE8] text-[#171917]">
                  <th className="px-4 py-3 font-semibold">Regulator / Body</th>
                  <th className="px-4 py-3 font-semibold">Governing Statute</th>
                  <th className="px-4 py-3 font-semibold">Compliance Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD3] bg-[#FFFFFF]">
                {REGULATORY_MATRIX.map((row) => (
                  <tr key={row.authority} className="align-top">
                    <td className="px-4 py-3.5 font-semibold text-[#171917]">
                      {row.authority}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[11px] leading-relaxed text-[#14532D]">
                      {row.statute}
                    </td>
                    <td className="px-4 py-3.5 leading-relaxed text-[#4A4E4A]">
                      {row.scope}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Companion Legal Policies Index */}
        <div className="border-t border-[#E2DDD3] pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
            Published Policies &amp; Online Legal Notices
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {companionPolicies.map((policy) => (
              <Link
                key={policy.id}
                to={policy.slug}
                className="group interactive-card flex flex-col justify-between border border-[#E2DDD3] bg-[#FBF9F5] p-4"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#14532D]">
                    {policy.kicker}
                  </p>
                  <h3 className="mt-1 font-serif text-base font-semibold text-[#171917] transition-colors group-hover:text-[#14532D]">
                    {policy.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A4E4A]">
                    {policy.summary}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D]">
                  <span>Read Policy</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </LegalDocumentLayout>
  );
}
