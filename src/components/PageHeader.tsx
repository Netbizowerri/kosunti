import { Link } from 'react-router-dom';
import MediaFrame from './MediaFrame';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface HeroImageConfig {
  src: string;
  alt: string;
  caption?: string;
  uncropped?: boolean;
}

interface PageHeaderProps {
  kicker?: string;
  title: string;
  lead: string;
  breadcrumbs?: BreadcrumbItem[];
  meta?: string[];
  heroImage?: HeroImageConfig;
}

export default function PageHeader({
  kicker,
  title,
  lead,
  breadcrumbs,
  meta,
  heroImage,
}: PageHeaderProps) {
  return (
    <section className="bg-pattern-woven-dots border-b border-[#E2DDD3]">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-12 lg:py-16">
        <div
          className={
            heroImage
              ? 'grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12'
              : undefined
          }
        >
          <div className={heroImage ? 'min-w-0 lg:col-span-7' : undefined}>
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav
                aria-label="Breadcrumb"
                className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6D716C]"
              >
                {breadcrumbs.map((crumb, idx) => (
                  <span
                    key={crumb.label}
                    className="inline-flex min-w-0 items-center gap-2"
                  >
                    {idx > 0 && <span aria-hidden="true">/</span>}
                    {crumb.to ? (
                      <Link
                        to={crumb.to}
                        className="transition-colors hover:text-[#14532D] hover:underline"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="font-medium text-[#171917] break-words">
                        {crumb.label}
                      </span>
                    )}
                  </span>
                ))}
              </nav>
            )}

            {kicker && (
              <p className="mb-3 text-xs font-medium tracking-wider text-[#14532D]">
                {kicker}
              </p>
            )}

            <h1 className="max-w-3xl break-words font-serif text-[1.95rem] font-semibold leading-[1.15] tracking-tight text-[#171917] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {title}
            </h1>

            <p className="mt-4 max-w-2xl break-words text-base leading-relaxed text-[#4A4E4A] sm:mt-5 sm:text-lg">
              {lead}
            </p>

            {meta && meta.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#E2DDD3] pt-4 text-xs text-[#6D716C]">
                {meta.map((item, index) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {index > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {heroImage && (
            <div className="min-w-0 lg:col-span-5">
              <MediaFrame
                src={heroImage.src}
                alt={heroImage.alt}
                caption={heroImage.caption}
                aspectClass="aspect-[4/3]"
                uncropped={heroImage.uncropped}
                priority
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
