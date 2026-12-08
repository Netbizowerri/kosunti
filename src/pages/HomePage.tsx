import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MediaFrame from '../components/MediaFrame';
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  BENEFICIARY_GROUPS,
  CORE_VALUES,
  FLUTTERWAVE_DONATION_URL,
  FOUNDATION_CONTACT,
  FOUNDATION_IMAGES,
  MISSION_STATEMENT,
  PROGRAMMES,
  VISION_STATEMENT,
  WHAT_WE_DO_SEVEN,
} from '../data/foundationData';

export default function HomePage() {
  const featuredProgrammes = PROGRAMMES.slice(0, 3);

  return (
    <div>
      {/* Institutional Marquee Hero — Architectural Grid Canvas */}
      <section className="bg-pattern-archival-grid border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Hero Copy */}
            <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6D716C]">
                  <span>Established 2013</span>
                  <span aria-hidden="true">·</span>
                  <span>Incorporated in Nigeria 2025</span>
                  <span aria-hidden="true">·</span>
                  <span>Lagos &amp; Ogun States, Nigeria</span>
                </div>

                <p className="mt-4 text-xs font-semibold tracking-wider text-[#14532D] uppercase sm:mt-5">
                  {FOUNDATION_CONTACT.motto}
                </p>

                <h1
                  id="home-heading"
                  tabIndex={-1}
                  className="mt-2 break-words font-serif text-[2rem] font-semibold leading-[1.12] tracking-tight text-[#171917] outline-none sm:text-5xl lg:text-[3.2rem] lg:leading-[1.08]"
                >
                  Creating{' '}
                  <span className="text-[#14532D]">Sustainable</span>{' '}
                  Communities.
                </h1>

                <div className="mt-5 max-w-xl space-y-3.5 text-base leading-relaxed text-[#4A4E4A]">
                  <p>
                    Koseunti Impact Foundation is a humanitarian and community
                    development organisation committed to improving the lives of
                    vulnerable individuals, disadvantaged children, women,
                    unemployed youths and underserved communities.
                  </p>
                  <p>
                    Established in 2013 as Olajide Oshodi World Outreach and
                    formally incorporated in Nigeria in 2025, the Foundation
                    continues its commitment to compassion, humanitarian service,
                    social development and sustainable community transformation.
                  </p>
                  <p>
                    Through strategic interventions, partnerships, community
                    engagement and humanitarian support, we work to create
                    opportunities, restore hope and improve the quality of life
                    of people in need.
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <a
                    href={FLUTTERWAVE_DONATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-btn inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#14532D] px-6 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-[#0F3F22] whitespace-nowrap sm:w-auto"
                  >
                    Donate Now
                  </a>
                  <Link
                    to="/partners-sponsors"
                    className="interactive-btn-ghost inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-[#171917]/25 bg-[#FFFFFF]/80 px-5 py-3 text-sm font-medium text-[#171917] hover:bg-[#FFFFFF] whitespace-nowrap sm:w-auto"
                  >
                    Partner With Us
                  </Link>
                  <Link
                    to="/contact"
                    className="group interactive-link inline-flex min-h-[44px] items-center justify-center gap-2 text-sm font-medium text-[#171917] transition-colors hover:text-[#14532D] whitespace-nowrap sm:px-2"
                  >
                    <span>Contact Us</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              <div className="mt-8 border-t border-[#E2DDD3] pt-4 text-xs leading-relaxed text-[#6D716C] sm:mt-10 sm:pt-5">
                Founder/President: {FOUNDATION_CONTACT.founderName} ·{' '}
                {FOUNDATION_CONTACT.email} · {FOUNDATION_CONTACT.phone}
              </div>
            </div>

            {/* Hero Documentary Photograph */}
            <div className="min-w-0 lg:col-span-6">
              <MediaFrame
                src={FOUNDATION_IMAGES.heroOutreach}
                alt="Koseunti Impact Foundation humanitarian outreach volunteers sharing educational supplies and food relief in Lagos, Nigeria"
                caption="Koseunti Impact Foundation — Giving Hope • Creating Impact • Transforming Lives."
                aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                className="flex h-full flex-col [&>div]:flex-1"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision & Our Mission Dual Statement — Adire Woven Texture */}
      <section className="bg-pattern-woven-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
            <Reveal className="flex min-w-0">
              <article className="interactive-card flex w-full flex-col justify-between border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-9">
                <div>
                  <p className="font-mono text-xs text-[#14532D]">01 · Vision</p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-[#171917] sm:text-3xl">
                    Our Vision
                  </h2>
                  <p className="mt-4 font-serif text-lg leading-relaxed text-[#171917] sm:text-xl">
                    {VISION_STATEMENT}
                  </p>
                </div>
                <div className="mt-6 border-t border-[#E2DDD3] pt-4">
                  <Link
                    to="/mission-vision"
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:underline"
                  >
                    <span>Read Our Mission and Vision</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.06} className="flex min-w-0">
              <article className="bg-pattern-forest-weave interactive-card flex w-full flex-col justify-between border border-[#14532D] p-6 text-[#FBF9F5] sm:p-9">
                <div>
                  <p className="font-mono text-xs text-[#C9B38A]">02 · Mission</p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-[#FBF9F5] sm:text-3xl">
                    Our Mission
                  </h2>
                  <p className="mt-4 font-serif text-lg leading-relaxed text-[#FBF9F5] sm:text-xl">
                    {MISSION_STATEMENT}
                  </p>
                </div>
                <div className="mt-6 border-t border-white/15 pt-4">
                  <Link
                    to="/programmes"
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9B38A] hover:underline"
                  >
                    <span>Explore Our Programmes</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What We Do (All 7 Brief Items) + Featured Photography Cards */}
      <section className="bg-pattern-contour border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <Reveal className="flex flex-col justify-between gap-4 border-b border-[#E2DDD3] pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl min-w-0">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                What We Do
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#171917] sm:text-4xl">
                Seven Areas of Humanitarian Action
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A4E4A]">
                Practical, compassionate interventions focused on Lagos and Ogun
                States, Nigeria.
              </p>
            </div>
            <Link
              to="/programmes"
              className="group interactive-link inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] transition-colors hover:text-[#0F3F22] whitespace-nowrap"
            >
              <span>View all programmes</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          {/* Complete 7-Point What We Do Ledger */}
          <StaggerGroup className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_WE_DO_SEVEN.map((item) => (
              <StaggerItem key={item.index} className="flex min-w-0">
                <Link
                  to={item.slug}
                  className="group interactive-card flex w-full flex-col justify-between border border-[#E2DDD3] bg-[#FFFFFF] p-5"
                >
                  <div>
                    <span className="font-mono text-xs text-[#14532D]">
                      {item.index}
                    </span>
                    <h3 className="mt-2 font-serif text-base font-semibold leading-snug text-[#171917] transition-colors group-hover:text-[#14532D]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D]">
                    <span>Read details</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Featured Documentary Programme Cards */}
          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
            {featuredProgrammes.map((programme) => (
              <StaggerItem key={programme.id} className="flex min-w-0">
                <article className="group interactive-card flex w-full min-w-0 flex-col border border-[#E2DDD3] bg-[#FFFFFF]">
                  <div className="p-4 pb-0">
                    <MediaFrame
                      src={programme.image}
                      alt={programme.imageAlt}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="font-mono text-xs text-[#6D716C]">
                        Programme {programme.index}
                      </p>
                      <h3 className="mt-2 font-serif text-xl font-semibold text-[#171917] transition-colors duration-200 group-hover:text-[#14532D]">
                        <Link to={programme.slug}>{programme.title}</Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                        {programme.headlineTagline}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-[#E2DDD3] pt-4">
                      <Link
                        to={programme.slug}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#14532D] transition-colors hover:text-[#0F3F22]"
                      >
                        <span>Explore {programme.shortTitle}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Editorial Story & Founder/President Spotlight — Subtle Paper Dot Matrix */}
      <section className="bg-pattern-paper-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="min-w-0 lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                About Koseunti Impact Foundation
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171917] sm:text-4xl">
                Our Story. Our Commitment. Our Impact.
              </h2>

              <div className="mt-6 max-w-2xl space-y-5 text-base leading-[1.78] text-[#4A4E4A]">
                <p className="editorial-dropcap">
                  Koseunti Impact Foundation is a humanitarian and community
                  development organisation established to bring hope, dignity and
                  meaningful change to vulnerable individuals, disadvantaged
                  families and underserved communities.
                </p>
                <p>
                  Our journey began in 2013 as Olajide Oshodi World Outreach,
                  driven by a commitment to humanitarian service, compassion and
                  community transformation. Building on this foundation, the
                  organisation was formally incorporated in Nigeria in 2025 as
                  Koseunti Impact Foundation.
                </p>
                <p>
                  Our activities focus on Lagos and Ogun States, Nigeria, with a
                  commitment to building partnerships and extending our
                  humanitarian reach through collaboration with local and
                  international organisations.
                </p>
              </div>

              {/* Our Commitment Box */}
              <div className="mt-8 border border-[#E2DDD3] bg-[#FFFFFF] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                  Our Commitment
                </p>
                <p className="mt-2 font-serif text-lg font-medium text-[#171917]">
                  We believe that every act of kindness can transform a life.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                  We are committed to reaching vulnerable people, supporting
                  disadvantaged communities and working with individuals,
                  corporate organisations, international foundations and
                  development partners to create lasting positive change.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E2DDD3] pt-6">
                <Link
                  to="/about"
                  className="group interactive-link inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] transition-colors hover:text-[#0F3F22]"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/partners-sponsors"
                  className="group interactive-link inline-flex items-center gap-2 text-sm font-medium text-[#4A4E4A] transition-colors hover:text-[#171917]"
                >
                  <span>Partner With Us</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            {/* Founder/President Archival Portrait Column */}
            <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
              <div className="group interactive-card border border-[#E2DDD3] bg-[#FFFFFF] p-4 sm:p-6">
                <MediaFrame
                  src={FOUNDATION_IMAGES.founderPortrait}
                  alt="Dr. Olajide Akinwunmi Oshodi, Founder/President, Koseunti Impact Foundation"
                  uncropped
                />
                <div className="mt-5 border-t border-[#E2DDD3] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                    Founder/President
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#171917]">
                    {FOUNDATION_CONTACT.founderName}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#6D716C]">
                    {FOUNDATION_CONTACT.founderTitle}.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A]">
                    His commitment to humanitarian service and community
                    development inspired the establishment of Olajide Oshodi
                    World Outreach in 2013 and its subsequent formal
                    incorporation as Koseunti Impact Foundation in 2025.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Beneficiaries, Core Values & Contact Details — Archival Grid */}
      <section className="bg-pattern-archival-grid border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Our Beneficiaries */}
            <Reveal className="min-w-0 lg:col-span-6">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Our Beneficiaries
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Who Our Programmes Support
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A4E4A]">
                Our programmes are designed to support vulnerable populations
                across Lagos State and Ogun State, Nigeria:
              </p>

              <ul className="mt-7 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3] bg-[#FFFFFF]/85">
                {BENEFICIARY_GROUPS.map((group, idx) => (
                  <li
                    key={group}
                    className="interactive-row flex items-center gap-3.5 px-3 py-3.5 sm:gap-4 sm:px-4"
                  >
                    <span className="shrink-0 font-mono text-xs text-[#14532D] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium text-[#171917]">
                      {group}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Official Contact Card */}
              <div className="mt-8 border border-[#E2DDD3] bg-[#FFFFFF] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                  Contact Information
                </p>
                <p className="mt-2 font-serif text-lg font-semibold text-[#171917]">
                  Koseunti Impact Foundation
                </p>
                <p className="mt-1 text-sm text-[#4A4E4A]">
                  Lagos and Ogun States, Nigeria.
                </p>
                <dl className="mt-4 space-y-2 border-t border-[#E2DDD3] pt-4 text-sm">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                    <dt className="text-xs text-[#6D716C]">Email</dt>
                    <dd className="break-all font-medium text-[#14532D]">
                      {FOUNDATION_CONTACT.email}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                    <dt className="text-xs text-[#6D716C]">Phone</dt>
                    <dd className="font-mono text-xs font-medium text-[#171917]">
                      {FOUNDATION_CONTACT.phone}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            {/* Our Values */}
            <div className="min-w-0 lg:col-span-6">
              <Reveal>
                <p className="text-xs font-medium tracking-wider text-[#14532D]">
                  Our Values
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                  Guided by Integrity &amp; Compassion
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4A4E4A]">
                  Our work is guided by integrity, accountability, transparency,
                  compassion and responsible humanitarian service.
                </p>
              </Reveal>

              <StaggerGroup className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CORE_VALUES.map((value) => (
                  <StaggerItem key={value.name} className="flex min-w-0">
                    <div className="interactive-card w-full min-w-0 border border-[#E2DDD3] bg-[#FFFFFF] p-5">
                      <p className="font-mono text-xs text-[#14532D]">
                        {value.index}
                      </p>
                      <h3 className="mt-2 font-serif text-lg font-semibold text-[#171917]">
                        {value.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4A4E4A]">
                        {value.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>

      {/* Support Our Mission — Forest Ink Woven Lattice CTA Band */}
      <section className="bg-pattern-forest-weave text-[#FBF9F5]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 sm:py-16 lg:py-20">
          <Reveal className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#C9B38A]">
                Support Our Mission
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#FBF9F5] sm:text-4xl">
                Every contribution matters. Every life matters. Every act of
                kindness creates an impact.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
                Your contribution can help provide educational materials,
                healthcare assistance, food support, skills training and
                humanitarian relief to people who need them most.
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
          </Reveal>
        </div>
      </section>
    </div>
  );
}
