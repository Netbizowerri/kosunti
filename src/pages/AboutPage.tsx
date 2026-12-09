import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import MediaFrame from '../components/MediaFrame';
import {
  BENEFICIARY_GROUPS,
  CORE_VALUES,
  FOUNDATION_CONTACT,
  FOUNDATION_IMAGES,
  HISTORY_TIMELINE,
} from '../data/foundationData';

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        kicker="About Koseunti Impact Foundation"
        title="Our Story. Our Commitment. Our Impact."
        lead="Koseunti Impact Foundation is a humanitarian and community development organisation established to bring hope, dignity and meaningful change to vulnerable individuals, disadvantaged families and underserved communities."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        meta={[
          'Established 2013 as Olajide Oshodi World Outreach',
          'Formally Incorporated in Nigeria in 2025',
          'Lagos State & Ogun State',
        ]}
      />

      {/* Who We Are & Institutional Narrative */}
      <section className="bg-pattern-archival-grid border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <h2 className="font-serif text-3xl font-semibold text-[#171917]">
                Who We Are
              </h2>
              <div className="mt-6 max-w-2xl space-y-5 text-base leading-[1.8] text-[#4A4E4A]">
                <p className="editorial-dropcap">
                  We are an organisation committed to serving humanity through
                  practical interventions that address poverty, vulnerability,
                  social inequality and community development challenges.
                </p>
                <p>
                  Our journey began in 2013 as Olajide Oshodi World Outreach,
                  driven by a commitment to humanitarian service, compassion and
                  community transformation. Building on this foundation, the
                  organisation was formally incorporated in Nigeria in 2025 as
                  Koseunti Impact Foundation.
                </p>
                <p>
                  We believe that every person deserves dignity, compassion,
                  opportunity and the chance to build a better future.
                </p>
                <p>
                  Our work is guided by integrity, accountability, transparency,
                  compassion and responsible humanitarian service.
                </p>
                <p>
                  Today, we continue to pursue our vision of a society where
                  vulnerable people have access to opportunities, support,
                  education, healthcare and the resources necessary to improve
                  their lives. Our activities focus on Lagos and Ogun States,
                  Nigeria, with a commitment to building partnerships and
                  extending our humanitarian reach through collaboration with
                  local and international organisations.
                </p>
              </div>
            </div>

            {/* Institutional Profile Definition List (Margin Sidebar) */}
            <aside className="min-w-0 lg:col-span-5">
              <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-5 sm:p-8">
                <p className="text-xs font-medium tracking-wider text-[#14532D]">
                  Institutional Record
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#171917]">
                  Foundation Overview
                </h3>
                <dl className="mt-5 divide-y divide-[#E2DDD3] text-sm">
                  <div className="py-3.5">
                    <dt className="text-xs text-[#6D716C]">Registered Name</dt>
                    <dd className="mt-1 font-medium text-[#171917]">
                      {FOUNDATION_CONTACT.organisationName}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#6D716C]">Originating Outreach</dt>
                    <dd className="mt-1 font-medium text-[#171917]">
                      Olajide Oshodi World Outreach (2013)
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#6D716C]">Formal Incorporation</dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-[#171917]">
                      2025 · Nigeria
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#6D716C]">Founder / President</dt>
                    <dd className="mt-1 font-medium text-[#171917]">
                      {FOUNDATION_CONTACT.founderName}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#6D716C]">Areas of Operation</dt>
                    <dd className="mt-1 font-medium text-[#171917]">
                      Lagos State &amp; Ogun State, Nigeria
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#6D716C]">Contact</dt>
                    <dd className="mt-1 break-all text-xs font-medium text-[#14532D]">
                      {FOUNDATION_CONTACT.email} · {FOUNDATION_CONTACT.phone}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#6D716C]">Motto</dt>
                    <dd className="mt-1 font-serif italic text-[#14532D]">
                      {FOUNDATION_CONTACT.motto}.
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Our History Timeline */}
      <section className="bg-pattern-woven-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#14532D]">
              Our History
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
              From Olajide Oshodi World Outreach (2013) to Koseunti Impact
              Foundation (2025)
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A4E4A]">
              Over the years, the commitment to supporting vulnerable people and
              underserved communities has remained central to our identity.
            </p>
          </div>

          <div className="mt-10 border-t border-[#E2DDD3]">
            {HISTORY_TIMELINE.map((milestone) => (
              <div
                key={milestone.year}
                className="grid grid-cols-1 gap-3 border-b border-[#E2DDD3] py-6 md:grid-cols-12 md:gap-4"
              >
                <div className="min-w-0 md:col-span-2">
                  <span className="font-mono text-lg font-medium text-[#14532D] tabular-nums">
                    {milestone.year}
                  </span>
                </div>
                <div className="min-w-0 md:col-span-4">
                  <h3 className="font-serif text-xl font-semibold text-[#171917]">
                    {milestone.title}
                  </h3>
                </div>
                <div className="min-w-0 md:col-span-6">
                  <p className="text-sm leading-relaxed text-[#4A4E4A]">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Founder: Dr. Olajide Akinwunmi Oshodi */}
      <section className="bg-pattern-paper-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <MediaFrame
                src={FOUNDATION_IMAGES.founderPortrait}
                alt="Dr. Olajide Akinwunmi Oshodi, Founder/President, Koseunti Impact Foundation"
                caption="Dr. Olajide Akinwunmi Oshodi — Founder/President, Koseunti Impact Foundation."
                uncropped
              />
            </div>

            <div className="min-w-0 lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Our Founder
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917] sm:text-4xl">
                {FOUNDATION_CONTACT.founderName}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#6D716C]">
                {FOUNDATION_CONTACT.founderTitle}
              </p>

              <div className="mt-6 max-w-2xl space-y-5 text-base leading-[1.8] text-[#4A4E4A]">
                <p>
                  Dr. Olajide Akinwunmi Oshodi is the Founder and President of
                  Koseunti Impact Foundation.
                </p>
                <p>
                  His commitment to humanitarian service and community
                  development inspired the establishment of Olajide Oshodi World
                  Outreach in 2013 and its subsequent formal incorporation as
                  Koseunti Impact Foundation in 2025.
                </p>
                <p>
                  Under his leadership, the Foundation is committed to promoting
                  humanitarian assistance, education, healthcare support, youth
                  and women empowerment, family welfare, prison care and
                  community development.
                </p>
                <p>
                  His vision is to build an organisation that brings hope to
                  vulnerable people and creates meaningful opportunities for
                  individuals and communities to achieve a better quality of
                  life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Member of the Board of Trustees: Mr. Adebowale Matthew Oshodi */}
      <section className="bg-pattern-paper-dots border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5 lg:order-2">
              <MediaFrame
                src="https://res.cloudinary.com/titznrnk/image/upload/v1796792207/WhatsApp_Image_2026-12-08_at_11.56.04_PM.jpg"
                alt="Mr. Adebowale Matthew Oshodi, Member of the Board of Trustees, Koseunti Impact Foundation"
                caption="Mr. Adebowale Matthew Oshodi — Member, Board of Trustees, Koseunti Impact Foundation."
                uncropped
              />
            </div>

            <div className="min-w-0 lg:col-span-7 lg:order-1">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Board of Trustees
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917] sm:text-4xl">
                Mr. Adebowale Matthew Oshodi
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#6D716C]">
                Member, Board of Trustees &middot; Koseunti Impact Foundation
              </p>

              <div className="mt-6 max-w-2xl space-y-5 text-base leading-[1.8] text-[#4A4E4A]">
                <p>
                  Mr. Adebowale Matthew Oshodi is a seasoned corporate
                  professional and business leader serving as a Senior Sales
                  Manager in a reputable organisation. He brings valuable
                  professional experience, leadership insight, strategic
                  thinking and organisational expertise to the governance of
                  Koseunti Impact Foundation.
                </p>
                <p>
                  As a member of the Board of Trustees, Mr. Oshodi plays an
                  important role in supporting the Foundation&rsquo;s vision,
                  providing guidance on organisational development, promoting
                  accountability and contributing to the strategic direction
                  of its humanitarian programmes.
                </p>
                <p>
                  He believes in the importance of responsible leadership,
                  sustainable development and collective efforts towards
                  improving the lives of vulnerable individuals and underserved
                  communities.
                </p>
                <p>
                  His involvement in Koseunti Impact Foundation reflects his
                  commitment to supporting initiatives that promote human
                  dignity, social welfare, education, empowerment and community
                  development.
                </p>
                <p>
                  Through his professional experience and service on the Board
                  of Trustees, Mr. Oshodi contributes to the Foundation&rsquo;s
                  commitment to integrity, transparency, accountability and
                  lasting social impact.
                </p>
              </div>

              <blockquote className="mt-8 border-l-2 border-[#14532D] bg-[#FFFFFF] p-5 sm:p-6">
                <p className="text-xs font-medium tracking-wider text-[#14532D]">
                  His guiding principle
                </p>
                <p className="mt-2 font-serif text-lg italic leading-relaxed text-[#171917] sm:text-xl">
                  &ldquo;Meaningful development comes through responsible
                  leadership, purposeful service and a commitment to making a
                  positive difference in the lives of others.&rdquo;
                </p>
              </blockquote>

              <p className="mt-6 font-serif italic text-sm text-[#14532D]">
                Koseunti Impact Foundation &mdash; Giving Hope &bull; Creating
                Impact &bull; Transforming Lives
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Operation & Beneficiaries */}
      <section className="bg-pattern-contour border-b border-[#E2DDD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Our Areas of Operation
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Lagos and Ogun States, Nigeria
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E4A]">
                Our humanitarian activities currently focus on Lagos State and
                Ogun State, Nigeria. We seek opportunities to collaborate with
                organisations and development partners within Nigeria and
                internationally.
              </p>

              <div className="mt-6 space-y-4">
                <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-5">
                  <p className="font-mono text-xs text-[#14532D]">
                    01 · {FOUNDATION_CONTACT.lagosOffice.label}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#171917]">
                    Lagos State, Nigeria
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A4E4A]">
                    {FOUNDATION_CONTACT.lagosOffice.addressLine1}{' '}
                    {FOUNDATION_CONTACT.lagosOffice.addressLine2}
                  </p>
                </div>

                <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-5">
                  <p className="font-mono text-xs text-[#14532D]">
                    02 · {FOUNDATION_CONTACT.ogunLocation.label}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#171917]">
                    Ogun State, Nigeria
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A4E4A]">
                    {FOUNDATION_CONTACT.ogunLocation.addressLine1}{' '}
                    {FOUNDATION_CONTACT.ogunLocation.addressLine2}
                  </p>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#14532D]">
                Our Beneficiaries
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
                Who Our Programmes Are Designed to Support
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E4A]">
                Our programmes are designed to support:
              </p>

              <ul className="mt-6 divide-y divide-[#E2DDD3] border-y border-[#E2DDD3] bg-[#FFFFFF] px-4 sm:px-6">
                {BENEFICIARY_GROUPS.map((item, idx) => (
                  <li key={item} className="flex items-center gap-3.5 py-4 sm:gap-4">
                    <span className="shrink-0 font-mono text-xs text-[#14532D] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm font-medium text-[#171917]">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values & Commitment to Partnerships & Join Our Mission */}
      <section className="bg-pattern-archival-grid">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#14532D]">
              Our Values
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#171917]">
              Six Principles Guiding Every Action
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val) => (
              <div
                key={val.name}
                className="interactive-card min-w-0 border border-[#E2DDD3] bg-[#FFFFFF] p-5 sm:p-6"
              >
                <span className="font-mono text-xs text-[#14532D]">
                  {val.index}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#171917]">
                  {val.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4E4A]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-pattern-woven-dots mt-12 border border-[#E2DDD3] p-6 sm:mt-16 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <p className="text-xs font-medium tracking-wider text-[#14532D]">
                  Our Commitment to Partnerships &amp; Join Our Mission
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171917] sm:text-3xl">
                  We recognise that sustainable humanitarian development requires
                  collaboration.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A] sm:text-base">
                  We welcome partnerships with international development
                  organisations, charitable foundations, corporate institutions,
                  government agencies, philanthropists, volunteers and
                  individuals who share our commitment to improving lives.
                  Together, we can reach more people, strengthen communities and
                  create lasting impact.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A] sm:text-base">
                  We invite you to become part of our journey. Whether through
                  donations, partnerships, volunteering, advocacy or programme
                  support, your contribution can help transform lives.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
                <Link
                  to="/donate"
                  className="interactive-btn inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#14532D] px-5 py-3 text-sm font-medium text-[#FBF9F5] hover:bg-[#0F3F22] whitespace-nowrap sm:w-auto"
                >
                  Donate Now
                </Link>
                <Link
                  to="/partners-sponsors"
                  className="group interactive-btn-ghost inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-[#171917]/25 bg-[#FFFFFF]/80 px-5 py-3 text-sm font-medium text-[#171917] hover:bg-[#FFFFFF] whitespace-nowrap sm:w-auto"
                >
                  <span>Partner With Us</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/contact"
                  className="interactive-btn-ghost inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-[#171917]/25 bg-[#FFFFFF]/80 px-5 py-3 text-sm font-medium text-[#171917] hover:bg-[#FFFFFF] whitespace-nowrap sm:w-auto"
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
