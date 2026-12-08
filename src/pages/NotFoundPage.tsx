import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { FOUNDATION_CONTACT } from '../data/foundationData';

/**
 * A silent redirect to "/" hides broken links and misremembered URLs behind a
 * page that never explains itself. This states what happened and offers real
 * ways forward.
 */
export default function NotFoundPage() {
  return (
    <div>
      <PageHeader
        kicker="Page Not Found"
        title="We Could Not Find That Page"
        lead="The address you followed does not match any page on this site. It may have moved, or the link may be incomplete."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Page Not Found' }]}
        meta={['Error 404']}
      />

      <section className="bg-pattern-archival-grid">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <h2 className="font-serif text-2xl font-semibold text-[#171917] sm:text-3xl">
                Where would you like to go?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A] sm:text-base">
                These are the main areas of the site. Everything below is
                publicly available.
              </p>

              <nav aria-label="Helpful links" className="mt-6">
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    { to: '/', label: 'Home', detail: 'Overview of the Foundation' },
                    { to: '/about', label: 'About Us', detail: 'Our story and commitment' },
                    { to: '/programmes', label: 'Our Programmes', detail: 'What we do on the ground' },
                    { to: '/projects-impact', label: 'Projects and Impact', detail: 'Completed and ongoing work' },
                    { to: '/donate', label: 'Donate', detail: 'Support a programme' },
                    { to: '/contact', label: 'Contact Us', detail: 'Reach the Foundation' },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="interactive-card flex h-full flex-col rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-4 transition-colors hover:border-[#14532D]"
                      >
                        <span className="text-sm font-semibold text-[#171917]">
                          {item.label}
                        </span>
                        <span className="mt-1 text-xs text-[#6D716C]">
                          {item.detail}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/"
                  className="interactive-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#14532D] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] hover:bg-[#0F3F22]"
                >
                  <Home className="h-4 w-4" aria-hidden="true" />
                  Return to Home
                </Link>
                <Link
                  to="/contact"
                  className="interactive-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#E2DDD3] bg-[#FBF9F5] px-5 py-2.5 text-sm font-medium text-[#171917] hover:bg-[#F3EFE8]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Report a Broken Link
                </Link>
              </div>
            </div>

            <aside className="min-w-0 lg:col-span-5">
              <div className="border border-[#E2DDD3] bg-[#FBF9F5] p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                  Still stuck?
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A]">
                  If you arrived here from a link on this site or in one of our
                  publications, please let us know so we can correct it.
                </p>
                <dl className="mt-4 space-y-2 border-t border-[#E2DDD3] pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-[#6D716C]">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${FOUNDATION_CONTACT.email}`}
                        className="interactive-link text-[#14532D] hover:underline"
                      >
                        {FOUNDATION_CONTACT.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#6D716C]">Phone</dt>
                    <dd>
                      <a
                        href={FOUNDATION_CONTACT.phoneHref}
                        className="interactive-link text-[#14532D] hover:underline"
                      >
                        {FOUNDATION_CONTACT.phone}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}