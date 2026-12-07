import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import {
  BENEFICIARY_GROUPS,
  CORE_VALUES,
  MISSION_STATEMENT,
  OUR_APPROACH_PRINCIPLES,
  VISION_STATEMENT,
} from '../data/foundationData';

export default function MissionVisionPage() {
  return (
    <div>
      <PageHeader
        kicker="Koseunti Impact Foundation"
        title="Our Mission and Vision"
        lead="Through strategic interventions, partnerships, community engagement and humanitarian support, we work to create opportunities, restore hope and improve the quality of life of people in need."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About Us', to: '/about' },
          { label: 'Our Mission and Vision' },
        ]}
        meta={['Giving Hope • Creating Impact • Transforming Lives']}
      />

      {/* Vision & Mission Dual Statement */}
      <section className="bg-pattern-archival-grid border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
            <article className="interactive-card flex min-w-0 flex-col justify-between border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-10">
              <div>
                <p className="font-mono text-xs text-[#14532D]">01 · Vision</p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-[#171917]">
                  Our Vision
                </h2>
                <p className="mt-5 font-serif text-xl leading-relaxed text-[#171917] sm:text-2xl">
                  {VISION_STATEMENT}
                </p>
              </div>
              <p className="mt-8 border-t border-[#E2DDD3] pt-5 text-sm leading-relaxed text-[#6D716C]">
                Continuing our journey begun in 2013 as Olajide Oshodi World
                Outreach and formally incorporated in Nigeria in 2025.
              </p>
            </article>

            <article className="bg-pattern-forest-weave interactive-card flex min-w-0 flex-col justify-between border border-[#14532D] p-6 text-[#FBF9F5] sm:p-10">
              <div>
                <p className="font-mono text-xs text-[#C9B38A]">02 · Mission</p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-[#FBF9F5]">
                  Our Mission
                </h2>
                <p className="mt-5 font-serif text-xl leading-relaxed text-[#FBF9F5] sm:text-2xl">
                  {MISSION_STATEMENT}
                </p>
              </div>
              <p className="mt-8 border-t border-white/15 pt-5 text-sm leading-relaxed text-white/80">
                Active across Lagos State and Ogun State, Nigeria, with local
                and international partnerships.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Our Core Values */}
      <section className="bg-pattern-woven-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#14532D]">
              Our Values
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
              Six Guiding Principles
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A4E4A]">
              Our work is guided by integrity, accountability, transparency,
              compassion and responsible humanitarian service.
            </p>
          </div>

          <div className="mt-10 border-t border-[#E2DDD3]">
            {CORE_VALUES.map((value) => (
              <div
                key={value.name}
                className="interactive-row grid grid-cols-1 gap-2.5 border-b border-[#E2DDD3] px-2 py-5 sm:py-6 md:grid-cols-12 md:gap-3"
              >
                <div className="min-w-0 md:col-span-2">
                  <span className="font-mono text-sm text-[#14532D] tabular-nums">
                    {value.index}
                  </span>
                </div>
                <div className="min-w-0 md:col-span-3">
                  <h3 className="font-serif text-xl font-semibold text-[#171917]">
                    {value.name}
                  </h3>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <p className="text-base leading-relaxed text-[#4A4E4A]">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach & Our Commitment */}
      <section className="bg-pattern-paper-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-4">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Our Approach
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Four Guiding Principles
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4E4A]">
                We believe that every act of kindness can transform a life. We
                are committed to reaching vulnerable people, supporting
                disadvantaged communities and working with individuals,
                corporate organisations, international foundations and development
                partners to create lasting positive change.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {OUR_APPROACH_PRINCIPLES.map((item) => (
                <div
                  key={item.index}
                  className="interactive-card min-w-0 border border-[#E2DDD3] bg-[#FFFFFF] p-5 sm:p-6"
                >
                  <p className="font-mono text-xs text-[#14532D]">{item.index}</p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#171917]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Beneficiaries Mandate & Next Steps */}
      <section className="bg-pattern-contour">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Our Beneficiaries
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Who Our Mission Serves
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E4A]">
                Across Lagos State and Ogun State, Nigeria, our programmes are
                designed to support vulnerable individuals, disadvantaged
                families, and underserved communities.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to="/programmes"
                  className="group interactive-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#14532D] px-5 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-[#0F3F22] whitespace-nowrap sm:w-auto"
                >
                  <span>Explore Our Programmes</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/donate"
                  className="interactive-btn-ghost inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-[#171917]/25 bg-[#FFFFFF]/80 px-5 py-3 text-sm font-medium text-[#171917] hover:bg-[#FFFFFF] whitespace-nowrap sm:w-auto"
                >
                  Donate Now
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <ol className="divide-y divide-[#E2DDD3] border-y border-[#E2DDD3] bg-[#FFFFFF] px-4 sm:px-6">
                {BENEFICIARY_GROUPS.map((group, idx) => (
                  <li key={group} className="flex items-center gap-3.5 py-4 sm:gap-4">
                    <span className="shrink-0 font-mono text-xs text-[#14532D] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm font-medium text-[#171917]">{group}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
