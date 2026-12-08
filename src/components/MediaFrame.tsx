import { useState } from 'react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  plateNumber?: string;
  plateTitle?: string;
  plateSubtitle?: string;
  /** Marks the LCP candidate for this page. Applies `fetchpriority="high"`. */
  priority?: boolean;
  uncropped?: boolean;
  /** Intrinsic pixel size, used to reserve space and prevent layout shift. */
  width?: number;
  height?: number;
}

export default function MediaFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  plateNumber = 'Plate',
  plateTitle = 'Koseunti Impact Foundation',
  plateSubtitle = 'Lagos & Ogun States, Nigeria',
  priority = false,
  uncropped = false,
  width,
  height,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);
  const showFallback = !src || hasError;

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`group/media relative w-full overflow-hidden rounded-sm border border-[#E2DDD3] bg-[#EFEAE0] ${
          uncropped && !showFallback ? '' : aspectClass
        }`}
      >
        {!showFallback ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            // Never lazy-load the LCP image; below-the-fold images use lazy alone
            // at normal priority.
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            width={width}
            height={height}
            onError={() => setHasError(true)}
            className={
              uncropped
                ? 'block h-auto w-full object-contain'
                : 'h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/media:scale-[1.035]'
            }
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#14532D] via-[#134627] to-[#0D321B] p-6 text-[#FBF9F5] sm:p-8">
            <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-xs tracking-wider text-white/75">
              <span>{plateNumber}</span>
              <span>EST. 2013 · INC. 2025</span>
            </div>

            <div className="my-auto py-4">
              <svg
                viewBox="0 0 120 48"
                fill="none"
                aria-hidden="true"
                className="mb-5 h-9 w-24 text-[#D9C7A3]/80"
              >
                <path
                  d="M4 24H116M28 8L44 24L28 40M92 8L76 24L92 40M60 6V42"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <circle cx="60" cy="24" r="9" stroke="currentColor" strokeWidth="1.25" />
              </svg>
              <p className="font-serif text-xl font-medium leading-snug text-[#FBF9F5] sm:text-2xl">
                {plateTitle}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">
                {plateSubtitle}
              </p>
            </div>

            <div className="border-t border-white/15 pt-3 text-xs text-white/70">
              Giving Hope · Creating Impact · Transforming Lives
            </div>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 font-serif text-xs italic leading-relaxed text-[#6D716C]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}