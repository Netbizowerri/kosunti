import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import PageHeader from './PageHeader';
import { LEGAL_PAGES, LegalPageSummary, LegalSection } from '../data/legalData';

interface LegalDocumentLayoutProps {
  page: LegalPageSummary;
  sections: LegalSection[];
  children?: ReactNode;
  contactEmail?: string;
  contactLabel?: string;
}

export default function LegalDocumentLayout({
  page,
  sections,
  children,
  contactEmail = 'koseuntiimpactfoundation@gmail.com',
  contactLabel = 'Foundation Secretariat & Compliance Desk',
}: LegalDocumentLayoutProps) {
  return (
    <div>
      <PageHeader
        kicker={page.kicker}
        title={page.title}
        lead={page.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Legal & Governance', to: '/legal-governance' },
          { label: page.shortTitle },
        ]}
        meta={[
          `Effective: ${page.effectiveDate}`,
          'Jurisdiction: Federal Republic of Nigeria',
        ]}
      />

      <section className="bg-pattern-archival-grid">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Sidebar: Document Outline + Legal Directory */}
            <aside className="min-w-0 space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              {/* Statutory Basis Summary Card */}
              <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#14532D]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Regulatory &amp; Statutory Basis</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#171917]">
                  {page.statutoryBasis}
                </p>
                <div className="mt-4 border-t border-[#E2DDD3] pt-3 text-xs text-[#6D716C]">
                  <p>Applies to: Koseunti Impact Foundation (Nigeria)</p>
                  <p className="mt-1">Last Reviewed: {page.effectiveDate}</p>
                </div>
              </div>

              {/* Section Jump Links */}
              <nav
                aria-label="In this policy"
                className="border border-[#E2DDD3] bg-[#FFFFFF] p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6D716C]">
                  In This Document
                </p>
                <ol className="mt-3 divide-y divide-[#E2DDD3]/70">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-2.5 py-2.5 text-xs leading-snug text-[#4A4E4A] transition-colors hover:text-[#14532D]"
                      >
                        <span className="shrink-0 font-mono text-[11px] text-[#6D716C] group-hover:text-[#14532D]">
                          {section.index}
                        </span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              {/* Legal & Governance Handbook Switcher */}
              <nav
                aria-label="Legal and governance pages"
                className="border border-[#E2DDD3] bg-[#F3EFE8]/85 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6D716C]">
                  Legal &amp; Governance Directory
                </p>
                <ul className="mt-3 space-y-1">
                  {LEGAL_PAGES.map((item) => {
                    const isCurrent = item.id === page.id;
                    return (
                      <li key={item.id}>
                        <Link
                          to={item.slug}
                          className={`flex items-center justify-between gap-2 rounded-sm px-3 py-2 text-xs font-medium transition-colors ${
                            isCurrent
                              ? 'bg-[#14532D] text-[#FBF9F5]'
                              : 'text-[#171917] hover:bg-[#FFFFFF] hover:text-[#14532D]'
                          }`}
                        >
                          <span className="truncate">{item.shortTitle}</span>
                          {!isCurrent && (
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 opacity-60"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Direct Compliance Desk Card */}
              <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-5">
                <p className="text-xs font-semibold text-[#171917]">
                  {contactLabel}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A4E4A]">
                  Questions, verification requests, or formal notices may be sent
                  directly to:
                </p>
                <p className="mt-2 break-all font-mono text-xs font-medium text-[#14532D]">
                  {contactEmail}
                </p>
                <Link
                  to="/contact"
                  className="interactive-link mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D]"
                >
                  <span>Contact the Secretariat</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>

            {/* Right Main Column: Structured Editorial Legal Clauses */}
            <article className="min-w-0 lg:col-span-8">
              <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-5 sm:p-8 lg:p-10">
                {children && <div className="mb-10">{children}</div>}

                <div className="divide-y divide-[#E2DDD3]">
                  {sections.map((section, idx) => (
                    <section
                      key={section.id}
                      id={section.id}
                      className={`scroll-mt-24 ${idx === 0 ? 'pb-8' : 'py-8'} ${
                        idx === sections.length - 1 ? 'pb-0' : ''
                      }`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="shrink-0 font-mono text-xs font-medium text-[#14532D] tabular-nums">
                          {section.index}
                        </span>
                        <h2 className="font-serif text-xl font-semibold text-[#171917] sm:text-2xl">
                          {section.heading}
                        </h2>
                      </div>

                      <div className="mt-4 space-y-4 text-sm leading-[1.82] text-[#4A4E4A] sm:text-[15px]">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}

                        {section.bullets && section.bullets.length > 0 && (
                          <ul className="mt-4 space-y-3 border-t border-[#E2DDD3]/70 pt-4">
                            {section.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex gap-3">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#14532D]"
                                />
                                <span className="min-w-0">
                                  {bullet.label && (
                                    <strong className="font-semibold text-[#171917]">
                                      {bullet.label}:{' '}
                                    </strong>
                                  )}
                                  {bullet.text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </section>
                  ))}
                </div>

                {/* Institutional Footer Sign-Off inside Document */}
                <div className="mt-10 border-t border-[#E2DDD3] pt-6 text-xs leading-relaxed text-[#6D716C]">
                  <p className="font-semibold text-[#171917]">
                    Koseunti Impact Foundation
                  </p>
                  <p className="mt-1">
                    Evolved from Olajide Oshodi World Outreach (2013) ·
                    Incorporated in the Federal Republic of Nigeria (2025) ·
                    Lagos State &amp; Ogun State Operations.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
