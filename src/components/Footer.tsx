import { Link } from 'react-router-dom';
import {
  FOUNDATION_CONTACT,
  FOUNDATION_IMAGES,
  PROGRAMMES,
} from '../data/foundationData';
import { LEGAL_PAGES } from '../data/legalData';

export default function Footer() {
  return (
    <footer className="border-t border-[#E2DDD3] bg-[#171917] text-[#E6E2D8]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand & Institutional Summary */}
          <div className="min-w-0 lg:col-span-4">
            <Link
              to="/"
              aria-label="Koseunti Impact Foundation — Home"
              className="inline-flex items-center rounded-sm bg-[#FBF9F5] px-3 py-1.5 transition-opacity duration-200 hover:opacity-90"
            >
              <img
                src={FOUNDATION_IMAGES.logo}
                alt="Koseunti Impact Foundation"
                width={200}
                height={50}
                loading="lazy"
                decoding="async"
                className="h-auto w-[180px] object-contain sm:h-[50px] sm:w-[200px]"
              />
            </Link>
            <p className="mt-3 text-sm font-medium tracking-wide text-[#C9B38A]">
              {FOUNDATION_CONTACT.motto}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B6B9B4]">
              Established in 2013 as Olajide Oshodi World Outreach and formally
              incorporated in Nigeria in 2025. Committed to humanitarian
              service, social development, and sustainable community
              transformation across Lagos and Ogun States.
            </p>
            <nav aria-label="Follow us" className="mt-6 border-t border-white/10 pt-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#FBF9F5]">
                Follow Us
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {FOUNDATION_CONTACT.social.map((profile) => (
                  <li key={profile.id}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${profile.label}: ${profile.handle} (opens in a new tab)`}
                      className="interactive-link inline-flex min-h-[40px] items-center rounded-sm border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#B6B9B4] transition-colors hover:border-white/25 hover:text-[#FBF9F5]"
                    >
                      {profile.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-6 space-y-1 border-t border-white/10 pt-4 text-xs text-[#9EA29C]">
              <p>Founder/President: {FOUNDATION_CONTACT.founderName}</p>
              <p className="break-all">Email: {FOUNDATION_CONTACT.email}</p>
              <p className="font-mono">Phone: {FOUNDATION_CONTACT.phone}</p>
              <p>
                Lagos: {FOUNDATION_CONTACT.lagosOffice.addressLine1}{' '}
                {FOUNDATION_CONTACT.lagosOffice.addressLine2}
              </p>
              <p>
                Ogun: {FOUNDATION_CONTACT.ogunLocation.addressLine1}{' '}
                {FOUNDATION_CONTACT.ogunLocation.addressLine2}
              </p>
            </div>
          </div>

          {/* Column 2: Foundation & Governance */}
          <div className="min-w-0 lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FBF9F5]">
              Foundation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B6B9B4]">
              <li>
                <Link to="/" className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/mission-vision"
                  className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]"
                >
                  Our Mission and Vision
                </Link>
              </li>
              <li>
                <Link
                  to="/projects-impact"
                  className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]"
                >
                  Projects and Impact
                </Link>
              </li>
              <li>
                <Link
                  to="/legal-governance"
                  className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]"
                >
                  Governance &amp; Legal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Programmes */}
          <div className="min-w-0 lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FBF9F5]">
              Our Programmes
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B6B9B4]">
              <li>
                <Link
                  to="/programmes"
                  className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]"
                >
                  All Programmes Overview
                </Link>
              </li>
              {PROGRAMMES.map((programme) => (
                <li key={programme.id}>
                  <Link
                    to={programme.slug}
                    className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]"
                  >
                    {programme.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Support & Contact */}
          <div className="min-w-0 lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FBF9F5]">
              Get Involved
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B6B9B4]">
              <li>
                <Link
                  to="/partners-sponsors"
                  className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]"
                >
                  Partner With Us
                </Link>
              </li>
              <li>
                <Link to="/donate" className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]">
                  Donate Now
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]">
                  Contact Us &amp; Volunteer
                </Link>
              </li>
            </ul>

            <div className="mt-6 rounded-sm border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-medium text-[#FBF9F5]">
                Support Our Mission
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B6B9B4]">
                Every contribution matters. Every life matters. Every act of
                kindness creates an impact.
              </p>
              <Link
                to="/donate"
                className="interactive-btn mt-3 inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#14532D] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#1A6B3B] whitespace-nowrap"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </div>

        {/* Legal, Compliance & Regulatory Policy Strip */}
        <nav
          aria-label="Legal and compliance policies"
          className="mt-12 border-t border-white/10 pt-6 sm:mt-14"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C9B38A]">
              Legal &amp; Compliance (Nigeria)
            </span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#B6B9B4]">
              {LEGAL_PAGES.map((policy) => (
                <li key={policy.id}>
                  <Link
                    to={policy.slug}
                    className="inline-block py-0.5 transition-colors hover:text-[#FBF9F5]"
                  >
                    {policy.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#9EA29C] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Koseunti Impact Foundation. Incorporated
            in Nigeria (2025). All rights reserved.
          </p>
          <p>Lagos State &amp; Ogun State, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
