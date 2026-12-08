/**
 * Head-tag writing shared by the build-time prerenderer and the runtime hook.
 *
 * Both paths call these pure functions so the markup a crawler reads and the
 * markup a hydrated page maintains are produced by one implementation.
 */

import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_ORIGIN,
  canonicalUrl,
  type PageSeo,
} from '../data/seoData';

/** A meta link, keyed by the attributes that identify it. */
export interface MetaTag {
  /** 'name' for <meta name>, 'property' for <meta property>. */
  attr: 'name' | 'property';
  key: string;
  content: string;
}

/** Absolute URL for a possibly-relative asset path. */
export function absoluteImageUrl(image: string | undefined): string {
  if (/^https?:\/\//.test(image ?? '')) return image!;
  // `canonicalUrl` always ends in `/` for the root, and asset paths always
  // start with one, so joining them naively produces a double slash.
  const joined = `${SITE_ORIGIN}${image ?? DEFAULT_OG_IMAGE}`;
  return joined.replace(/([^:])\/{2,}/g, '$1/');
}

/**
 * The complete meta set for a route. Returned as data rather than a string so
 * the prerenderer can serialise it and the runtime can diff against the live DOM.
 */
export function buildMetaTags(seo: PageSeo): MetaTag[] {
  const image = absoluteImageUrl(seo.ogImage);
  const url = canonicalUrl(seo.path);

  const tags: MetaTag[] = [
    { attr: 'name', key: 'description', content: seo.description },
    { attr: 'name', key: 'robots', content: seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' },
    { attr: 'name', key: 'keywords', content: seo.keywords.join(', ') },
    { attr: 'property', key: 'og:type', content: 'website' },
    { attr: 'property', key: 'og:site_name', content: SITE_NAME },
    { attr: 'property', key: 'og:title', content: seo.title },
    { attr: 'property', key: 'og:description', content: seo.description },
    { attr: 'property', key: 'og:url', content: url },
    { attr: 'property', key: 'og:image', content: image },
    { attr: 'property', key: 'og:image:width', content: '1200' },
    { attr: 'property', key: 'og:image:height', content: '630' },
    { attr: 'property', key: 'og:locale', content: 'en_NG' },
    { attr: 'name', key: 'twitter:card', content: 'summary_large_image' },
    { attr: 'name', key: 'twitter:title', content: seo.title },
    { attr: 'name', key: 'twitter:description', content: seo.description },
    { attr: 'name', key: 'twitter:image', content: image },
  ];

  return tags;
}

/** The canonical link href for a route. */
export function canonicalHref(seo: PageSeo): string {
  return canonicalUrl(seo.path);
}

/** Document title for a route. */
export function documentTitle(seo: PageSeo): string {
  return `${seo.title} | ${SITE_NAME}`;
}