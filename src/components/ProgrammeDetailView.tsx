import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from './PageHeader';
import MediaFrame from './MediaFrame';
import {
  FLUTTERWAVE_DONATION_URL,
  PROGRAMMES,
  ProgrammeItem,
} from '../data/foundationData';

interface ProgrammeDetailViewProps {
  programme: ProgrammeItem;
  additionalSection?: ReactNode;
}

export default function ProgrammeDetailView({
  programme,
  additionalSection,
}: ProgrammeDetailViewProps) {
  const otherProgrammes = PROGRAMMES.filter((item) => item.id !== programme.id);

  return (
    <div>
      <PageHeader
        kicker={`Programme ${programme.index} · Koseunti Impact Foundation`}
        title={programme.title}
        lead={programme.headlineTagline}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Programmes', to: '/programmes' },
          { label: programme.title },
        ]}
        meta={programme.locations}
      />

      {/* Documentary Hero Frame + Objectives Summary */}
      <section className="bg-pattern-archival-grid border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <MediaFrame
                src={programme.image}
                alt={programme.imageAlt}
                caption={programme.imageCaption}
                aspectClass="aspect-[16/10]"
                plateNumber={`Programme ${programme.index}`}
                plateTitle={programme.title}
                plateSubtitle={programme.headlineTagline}
                priority
              />
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-5 sm:p-7">
                <p className="text-xs font-medium tracking-wider text-[#14532D]">
                  Our Objectives
                </p>
                <ul className="mt-4 divide-y divide-[#E2DDD3]">
                  {programme.objectives.map((objective, idx) => (
                    <li
                      key={objective}
                      className="flex gap-3 py-3 text-sm leading-relaxed text-[#4A4E4A] first:pt-0 last:pb-0"
                    >
                      <span className="shrink-0 font-mono text-xs text-[#14532D] pt-0.5 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-2.5 border-t border-[#E2DDD3] pt-5 sm:flex-row">
                  <a
                    href={FLUTTERWAVE_DONATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-btn inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm bg-[#14532D] px-4 py-2.5 text-sm font-medium text-[#FBF9F5] hover:bg-[#0F3F22] whitespace-nowrap"
                  >
                    Donate Now
                  </a>
                  <Link
                    to={`/donate?programme=${programme.id}`}
                    className="interactive-btn-ghost inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm border border-[#14532D]/30 bg-[#FBF9F5] px-4 py-2.5 text-sm font-medium text-[#14532D] hover:bg-[#EDF4EF] whitespace-nowrap"
                  >
                    Sponsor Programme
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Programme Overview & Interventions + Right Margin Dossier */}
      <section className="bg-pattern-paper-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Main Content */}
            <div className="min-w-0 lg:col-span-8">
              <h2 className="font-serif text-2xl font-semibold text-[#171917] sm:text-3xl">
                {programme.headlineTagline}
              </h2>
              <div className="mt-5 max-w-2xl space-y-4 text-base leading-[1.8] text-[#4A4E4A]">
                {programme.leadParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {programme.statutoryNotice && (
                <div className="mt-6 border border-[#E2DDD3] bg-[#F3EFE8] p-4 text-sm font-medium text-[#171917]">
                  {programme.statutoryNotice}
                </div>
              )}

              <div className="mt-10 sm:mt-12">
                <p className="text-xs font-medium tracking-wider text-[#14532D]">
                  Programme Delivery
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
                  {programme.interventionsHeading}
                </h3>

                <div className="mt-6 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3]">
                  {programme.interventions.map((item, idx) => (
                    <div key={item.title} className="py-5 sm:py-6">
                      <div className="flex items-baseline gap-3">
                        <span className="shrink-0 font-mono text-xs text-[#14532D] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h4 className="font-serif text-lg font-semibold text-[#171917] sm:text-xl">
                          {item.title}
                        </h4>
                      </div>
                      {item.intro && (
                        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4A4E4A] sm:pl-7 sm:text-base">
                          {item.intro}
                        </p>
                      )}
                      {item.description && (
                        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4A4E4A] sm:pl-7 sm:text-base">
                          {item.description}
                        </p>
                      )}
                      {item.bullets && item.bullets.length > 0 && (
                        <ul className="mt-3 space-y-1.5 text-sm text-[#4A4E4A] sm:pl-7">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="flex gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#14532D]"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {additionalSection && (
                <div className="mt-10 sm:mt-12">{additionalSection}</div>
              )}

              {/* Programme Closing Call-to-Action Box */}
              <div className="bg-pattern-forest-weave mt-10 border border-[#14532D] p-6 text-[#FBF9F5] sm:mt-12 sm:p-8">
                <p className="text-xs font-medium tracking-wider text-[#C9B38A]">
                  Koseunti Impact Foundation
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#FBF9F5] sm:text-3xl">
                  {programme.closingSectionTitle}
                </h3>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {programme.closingParagraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    to={`/donate?programme=${programme.id}`}
                    className="interactive-btn inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#FBF9F5] px-5 py-2.5 text-sm font-semibold text-[#14532D] hover:bg-[#EFEAE0] whitespace-nowrap sm:w-auto"
                  >
                    Donate Now
                  </Link>
                  <Link
                    to="/partners-sponsors"
                    className="interactive-btn-ghost inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-white/30 px-5 py-2.5 text-sm font-medium text-[#FBF9F5] hover:bg-white/10 whitespace-nowrap sm:w-auto"
                  >
                    Partner With Us
                  </Link>
                  <Link
                    to="/contact"
                    className="interactive-btn-ghost inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-white/30 px-5 py-2.5 text-sm font-medium text-[#FBF9F5] hover:bg-white/10 whitespace-nowrap sm:w-auto"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Margin Dossier */}
            <aside className="min-w-0 space-y-6 sm:space-y-8 lg:col-span-4">
              <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-6">
                <h3 className="font-serif text-lg font-semibold text-[#171917]">
                  {programme.beneficiariesHeading}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4A4E4A]">
                  {programme.beneficiaries.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 border-t border-[#E2DDD3] pt-2.5 first:border-t-0 first:pt-0"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#14532D]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#E2DDD3] bg-[#F3EFE8] p-6">
                <h3 className="font-serif text-lg font-semibold text-[#171917]">
                  {programme.partnershipHeading}
                </h3>
                <p className="mt-2 text-xs text-[#6D716C]">
                  We welcome support and collaboration from:
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4A4E4A]">
                  {programme.partnershipPartners.map((partner) => (
                    <li
                      key={partner}
                      className="border-t border-[#E2DDD3] pt-2.5 first:border-t-0 first:pt-0"
                    >
                      {partner}
                    </li>
                  ))}
                </ul>
                {programme.partnershipFocusNote && (
                  <p className="mt-4 border-t border-[#E2DDD3] pt-4 text-xs leading-relaxed text-[#4A4E4A]">
                    {programme.partnershipFocusNote}
                  </p>
                )}
                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    to={`/donate?programme=${programme.id}`}
                    className="interactive-btn inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#14532D] px-4 py-2.5 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#0F3F22]"
                  >
                    Donate Now
                  </Link>
                  <Link
                    to="/partners-sponsors"
                    className="interactive-btn-ghost inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#171917]/20 bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#171917] transition-colors hover:bg-[#FBF9F5]"
                  >
                    Partner With Us
                  </Link>
                  <Link
                    to="/contact"
                    className="interactive-btn-ghost inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#171917]/20 bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#171917] transition-colors hover:bg-[#FBF9F5]"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Explore Other Programmes Rail */}
      <section className="bg-pattern-woven-dots">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E2DDD3] pb-4">
            <h2 className="font-serif text-2xl font-semibold text-[#171917]">
              Other Foundation Programmes
            </h2>
            <Link
              to="/programmes"
              className="interactive-link text-sm font-medium text-[#14532D] whitespace-nowrap"
            >
              View all programmes
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherProgrammes.map((item) => (
              <Link
                key={item.id}
                to={item.slug}
                className="group interactive-card flex flex-col justify-between border border-[#E2DDD3] bg-[#FFFFFF] p-4"
              >
                <div>
                  <span className="font-mono text-xs text-[#6D716C]">
                    {item.index}
                  </span>
                  <h3 className="mt-1.5 font-serif text-base font-semibold text-[#171917] transition-colors duration-200 group-hover:text-[#14532D]">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#14532D]">
                  <span>View</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
