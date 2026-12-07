import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { SPRING_SNAPPY } from '../components/MotionPrimitives';
import {
  FLUTTERWAVE_DONATION_URL,
  OUR_APPROACH_PRINCIPLES,
  SEVEN_PROGRAMME_PILLARS,
} from '../data/foundationData';

type FilterCategory = 'all' | 'development' | 'welfare' | 'community';

const PILLAR_CATEGORY: Record<string, FilterCategory> = {
  '01': 'development',
  '02': 'welfare',
  '03': 'development',
  '04': 'development',
  '05': 'welfare',
  '06': 'welfare',
  '07': 'community',
};

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Programmes (7)' },
  { id: 'development', label: 'Education, Youth & Women' },
  { id: 'welfare', label: 'Health, Relief & Prison Care' },
  { id: 'community', label: 'Community Development' },
];

export default function ProgrammesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');

  const filteredPillars =
    activeFilter === 'all'
      ? SEVEN_PROGRAMME_PILLARS
      : SEVEN_PROGRAMME_PILLARS.filter(
          (item) => PILLAR_CATEGORY[item.index] === activeFilter
        );

  return (
    <div>
      <PageHeader
        kicker="Our Programmes"
        title="Practical Humanitarian Actions. Sustainable Community Impact."
        lead="At Koseunti Impact Foundation, we believe that meaningful change begins with identifying the needs of vulnerable people and responding through practical, compassionate and sustainable interventions."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Programmes' }]}
        meta={[
          'Lagos State & Ogun State, Nigeria',
          '7 Core Humanitarian Areas',
          'Open to Local & International Partnerships',
        ]}
      />

      {/* Intro Narrative & 7-Programme Directory */}
      <section className="bg-pattern-contour border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14 lg:py-16">
          <div className="max-w-3xl space-y-4 text-base leading-relaxed text-[#4A4E4A]">
            <p>
              Our programmes are designed to address poverty, educational
              disadvantages, healthcare challenges, unemployment, family
              vulnerability and other social difficulties affecting underserved
              communities.
            </p>
            <p>
              We focus our humanitarian activities on Lagos and Ogun States,
              Nigeria, while welcoming partnerships that can help extend our
              impact.
            </p>
          </div>

          {/* Interactive Segmented Filter Bar */}
          <div className="mt-8 flex flex-col justify-between gap-4 border-y border-[#E2DDD3] py-5 lg:flex-row lg:items-center">
            <p className="text-sm text-[#6D716C]">
              Showing{' '}
              <span className="font-mono font-medium text-[#171917] tabular-nums">
                {filteredPillars.length}
              </span>{' '}
              of{' '}
              <span className="font-mono font-medium text-[#171917] tabular-nums">
                {SEVEN_PROGRAMME_PILLARS.length}
              </span>{' '}
              programme areas
            </p>

            <div
              role="group"
              aria-label="Filter programmes by focus area"
              className="grid w-full grid-cols-1 gap-1 rounded-sm border border-[#E2DDD3] bg-[#F3EFE8] p-1 sm:flex sm:w-auto sm:flex-wrap sm:items-center"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveFilter(option.id)}
                    className={`relative min-h-[40px] rounded-sm px-3.5 py-2 text-left text-xs font-medium transition-colors duration-150 sm:min-h-[36px] sm:text-center sm:whitespace-nowrap ${
                      isActive
                        ? 'text-[#14532D]'
                        : 'text-[#4A4E4A] hover:text-[#171917]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="programme-filter-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-sm bg-[#FFFFFF] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 7 Programme Cards matching client brief */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredPillars.map((pillar) => (
              <article
                key={pillar.index}
                className="group interactive-card flex min-w-0 flex-col justify-between border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-8"
              >
                <div>
                  <span className="font-mono text-xs text-[#14532D]">
                    {pillar.index} · Programme Area
                  </span>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-[#171917] transition-colors group-hover:text-[#14532D]">
                    <Link to={pillar.slug}>{pillar.title}</Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A] sm:text-base">
                    {pillar.summary}
                  </p>
                  <p className="mt-5 text-xs font-semibold text-[#171917]">
                    {pillar.leadLabel}
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#4A4E4A]">
                    {pillar.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#14532D]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  {pillar.footnote && (
                    <p className="mt-4 border-t border-[#E2DDD3] pt-3 text-xs italic text-[#6D716C]">
                      {pillar.footnote}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DDD3] pt-4">
                  <Link
                    to={pillar.slug}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:underline"
                  >
                    <span>Explore {pillar.title}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    to="/donate"
                    className="text-xs font-medium text-[#4A4E4A] hover:text-[#14532D]"
                  >
                    Support this programme
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach (Identify, Intervene, Collaborate, Evaluate) */}
      <section className="bg-pattern-paper-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#14532D]">
              Our Approach
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
              Guided by Four Principles
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OUR_APPROACH_PRINCIPLES.map((step) => (
              <div
                key={step.index}
                className="interactive-card min-w-0 border border-[#E2DDD3] bg-[#FFFFFF] p-6"
              >
                <span className="font-mono text-xs text-[#14532D]">
                  {step.index}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#171917]">
                  {step.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner With Us & Support Our Programmes */}
      <section className="bg-pattern-forest-weave text-[#FBF9F5]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#C9B38A]">
                Support Our Programmes
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FBF9F5]">
                Every donation, partnership and act of service can make a
                difference.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                We welcome collaboration with international foundations,
                corporate organisations, government institutions, development
                agencies, philanthropists and individuals who share our
                humanitarian vision. Your partnership can help us expand our
                programmes and reach more people. Together, we can give hope,
                create impact and transform lives.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
              <a
                href={FLUTTERWAVE_DONATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-btn inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#FBF9F5] px-5 py-3 text-sm font-semibold text-[#14532D] hover:bg-[#EFEAE0] whitespace-nowrap sm:w-auto"
              >
                Donate Now
              </a>
              <Link
                to="/partners-sponsors"
                className="interactive-btn-ghost inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-white/30 px-5 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-white/10 whitespace-nowrap sm:w-auto"
              >
                Partner With Us
              </Link>
              <Link
                to="/contact"
                className="interactive-btn-ghost inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-white/30 px-5 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-white/10 whitespace-nowrap sm:w-auto"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
