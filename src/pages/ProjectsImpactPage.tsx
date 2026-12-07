import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { SPRING_SNAPPY } from '../components/MotionPrimitives';
import {
  BENEFICIARY_GROUPS,
  FLUTTERWAVE_DONATION_URL,
  FOUNDATION_CONTACT,
  OUR_APPROACH_PRINCIPLES,
  SEVEN_PROGRAMME_PILLARS,
} from '../data/foundationData';

type ScopeFilter = 'all' | 'lagos-ogun' | 'humanitarian' | 'empowerment';

export default function ProjectsImpactPage() {
  const [selectedScope, setSelectedScope] = useState<ScopeFilter>('all');

  const visiblePillars = SEVEN_PROGRAMME_PILLARS.filter((pillar) => {
    if (selectedScope === 'all' || selectedScope === 'lagos-ogun') return true;
    if (selectedScope === 'empowerment') {
      return ['01', '03', '04', '07'].includes(pillar.index);
    }
    return ['02', '05', '06'].includes(pillar.index);
  });

  return (
    <div>
      <PageHeader
        kicker="Projects & Impact Framework"
        title="Projects and Impact"
        lead="Established in 2013 as Olajide Oshodi World Outreach and formally incorporated in Nigeria in 2025, Koseunti Impact Foundation focuses practical humanitarian projects and sustainable community development across Lagos and Ogun States."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects and Impact' },
        ]}
        meta={[
          'Lagos State & Ogun State, Nigeria',
          'Identify · Intervene · Collaborate · Evaluate',
        ]}
      />

      {/* Active Locations & Institutional Footprint */}
      <section className="bg-pattern-archival-grid border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="interactive-card border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-8">
              <p className="font-mono text-xs text-[#14532D]">
                01 · {FOUNDATION_CONTACT.lagosOffice.label}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
                Lagos State Operations
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                {FOUNDATION_CONTACT.lagosOffice.addressLine1}{' '}
                {FOUNDATION_CONTACT.lagosOffice.addressLine2}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#6D716C]">
                Coordinating education support, food relief, youth &amp; women
                empowerment, healthcare outreach with qualified partners, and
                community welfare initiatives in Lagos State.
              </p>
            </div>

            <div className="interactive-card border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-8">
              <p className="font-mono text-xs text-[#14532D]">
                02 · {FOUNDATION_CONTACT.ogunLocation.label}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
                Ogun State Operations
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                {FOUNDATION_CONTACT.ogunLocation.addressLine1}{' '}
                {FOUNDATION_CONTACT.ogunLocation.addressLine2}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#6D716C]">
                Serving disadvantaged households, children, elderly residents,
                and underserved communities across Ogun State through direct
                interventions and development partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach & Accountability Commitments */}
      <section className="bg-pattern-paper-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#14532D]">
              Accountability &amp; Delivery
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
              How Our Projects Create Lasting Impact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A] sm:text-base">
              We are committed to promoting transparency and responsible
              management of humanitarian resources—ensuring assistance reaches
              intended beneficiaries through appropriate identification,
              distribution, documentation, and monitoring processes.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OUR_APPROACH_PRINCIPLES.map((principle) => (
              <div
                key={principle.index}
                className="interactive-card border border-[#E2DDD3] bg-[#FFFFFF] p-6"
              >
                <span className="font-mono text-xs text-[#14532D]">
                  {principle.index}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#171917]">
                  {principle.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Programme Areas Matrix */}
      <section className="bg-pattern-contour border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD3] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Programme Portfolio
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Seven Core Areas of Impact
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter impact areas"
              className="grid w-full grid-cols-2 gap-1 rounded-sm border border-[#E2DDD3] bg-[#F3EFE8] p-1 sm:flex sm:w-auto sm:items-center"
            >
              {(
                [
                  { id: 'all', label: 'All Areas (7)' },
                  { id: 'empowerment', label: 'Education & Development' },
                  { id: 'humanitarian', label: 'Health, Relief & Prison' },
                ] as const
              ).map((tab) => {
                const isActive = selectedScope === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedScope(tab.id)}
                    className={`relative min-h-[38px] rounded-sm px-3 py-1.5 text-center text-xs font-medium transition-colors sm:whitespace-nowrap ${
                      isActive
                        ? 'text-[#14532D]'
                        : 'text-[#4A4E4A] hover:text-[#171917]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-state-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-sm bg-[#FFFFFF] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visiblePillars.map((pillar) => (
              <article
                key={pillar.index}
                className="group interactive-card flex flex-col justify-between border border-[#E2DDD3] bg-[#FFFFFF] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6D716C]">
                    <span className="font-mono text-[#14532D]">
                      Area {pillar.index}
                    </span>
                    <span>Lagos &amp; Ogun States, Nigeria</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#171917] transition-colors group-hover:text-[#14532D]">
                    <Link to={pillar.slug}>{pillar.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                    {pillar.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#E2DDD3] pt-4 text-xs text-[#4A4E4A]">
                    {pillar.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span aria-hidden="true" className="text-[#14532D]">
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2DDD3] pt-4">
                  <Link
                    to={pillar.slug}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:underline"
                  >
                    <span>View programme details</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    to="/donate"
                    className="text-xs font-medium text-[#4A4E4A] hover:text-[#14532D]"
                  >
                    Sponsor area
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Priority Beneficiaries & Collaboration Callout */}
      <section className="bg-pattern-woven-dots">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Priority Populations
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Communities &amp; Beneficiaries Reached
              </h2>
              <ul className="mt-5 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3] bg-[#FFFFFF] px-4">
                {BENEFICIARY_GROUPS.map((group, idx) => (
                  <li key={group} className="flex items-center gap-3 py-3 text-sm text-[#171917]">
                    <span className="font-mono text-xs text-[#14532D]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{group}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-pattern-forest-weave border border-[#14532D] p-6 text-[#FBF9F5] sm:p-8 lg:col-span-6">
              <p className="text-xs font-medium tracking-wider text-[#C9B38A]">
                Partner &amp; Support
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#FBF9F5]">
                Expand Community Impact With Us
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Whether through donations, partnerships, volunteering, advocacy
                or programme support, your contribution can help transform lives
                across Lagos and Ogun States.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={FLUTTERWAVE_DONATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#FBF9F5] px-5 py-2.5 text-sm font-semibold text-[#14532D] hover:bg-[#EFEAE0] sm:w-auto"
                >
                  Donate Now
                </a>
                <Link
                  to="/partners-sponsors"
                  className="interactive-btn-ghost inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-white/30 px-5 py-2.5 text-sm font-medium text-[#FBF9F5] hover:bg-white/10 sm:w-auto"
                >
                  Partner With Us
                </Link>
                <Link
                  to="/contact"
                  className="interactive-btn-ghost inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-white/30 px-5 py-2.5 text-sm font-medium text-[#FBF9F5] hover:bg-white/10 sm:w-auto"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
