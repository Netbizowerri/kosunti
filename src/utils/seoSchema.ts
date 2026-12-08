/**
 * JSON-LD graph construction.
 *
 * Emitted as <script type="application/ld+json"> in the prerendered <head> and
 * re-synced on client navigation, so the structured data a crawler sees is the
 * same graph a user's browser holds.
 *
 * Types chosen for a registered Nigerian nonprofit: `NGOOrganization` sits at
 * the root of every page (entity definition matters more for AI citation than
 * any single page type), with per-page graphs layered on top.
 */

import {
  ORG,
  SITE_NAME,
  SITE_ORIGIN,
  canonicalUrl,
  type PageSeo,
} from '../data/seoData';
import { FOUNDATION_CONTACT, FOUNDATION_IMAGES } from '../data/foundationData';

/** Stable identifier for the organisation entity, referenced by every page. */
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

function address(line1: string, line2: string) {
  return {
    '@type': 'PostalAddress',
    streetAddress: line1.replace(/,$/, ''),
    addressRegion: line2.includes('Lagos') ? 'Lagos State' : 'Ogun State',
    addressCountry: 'NG',
  };
}

/** Root organisation graph. Present on every page. */
export function organizationSchema() {
  return {
    '@type': ['NGOOrganization', 'Organization'],
    '@id': ORG_ID,
    name: ORG.name,
    legalName: ORG.legalName,
    alternateName: 'Olajide Oshodi World Outreach',
    url: SITE_ORIGIN,
    logo: {
      '@type': 'ImageObject',
      url: FOUNDATION_IMAGES.logo,
      width: 240,
      height: 60,
    },
    slogan: ORG.motto,
    description:
      'Humanitarian and community development organisation serving vulnerable individuals, families and underserved communities across Lagos and Ogun States, Nigeria.',
    email: ORG.email,
    telephone: ORG.phone,
    foundingDate: ORG.founded,
    founder: {
      '@type': 'Person',
      name: ORG.founder,
      jobTitle: ORG.founderTitle,
    },
    sameAs: [...ORG.socialUrls],
    areaServed: ORG.areasServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
    address: [
      { ...address(FOUNDATION_CONTACT.lagosOffice.addressLine1, FOUNDATION_CONTACT.lagosOffice.addressLine2), '@type': 'PostalAddress' },
      { ...address(FOUNDATION_CONTACT.ogunLocation.addressLine1, FOUNDATION_CONTACT.ogunLocation.addressLine2), '@type': 'PostalAddress' },
    ],
    knowsLanguage: ['en-NG'],
  };
}

/** Site-wide WebSite graph, enabling the sitelink search box slot. */
export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_ORIGIN,
    name: SITE_NAME,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-NG',
  };
}

function breadcrumbSchema(seo: PageSeo) {
  const trail = seo.breadcrumbs ?? [{ name: 'Home', path: '/' }];
  if (trail.length < 2) return null;

  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  };
}

/** Per-page graph variant, chosen by `PageSeo.schema`. */
function pageTypeSchema(seo: PageSeo): Record<string, unknown> {
  const base = {
    '@type': 'WebPage',
    '@id': `${canonicalUrl(seo.path)}#webpage`,
    url: canonicalUrl(seo.path),
    name: seo.title,
    description: seo.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en-NG',
  };

  switch (seo.schema) {
    case 'AboutPage':
      return { ...base, '@type': 'AboutPage', mainEntityOfPage: { '@id': ORG_ID } };
    case 'ContactPage':
      return { ...base, '@type': 'ContactPage' };
    case 'DonationPage':
      // The page is a WebPage; the donation is the action it offers. Declaring
      // the page itself as a DonateAction would be an invalid type.
      return {
        ...base,
        potentialAction: {
          '@type': 'DonateAction',
          name: 'Donate to Koseunti Impact Foundation',
          target: canonicalUrl('/donate'),
        },
      };
    case 'Article':
    case 'FAQPage':
      // No page currently carries an FAQ block or a dated article body; these
      // cases exist so adding one later does not require touching this switch.
      return { ...base, '@type': seo.schema };
    case 'WebPage':
    default:
      return base;
  }
}

/**
 * Full graph for a route: organisation, website, the page itself, and its
 * breadcrumb trail when one is defined.
 */
export function buildSchema(seo: PageSeo): object {
  const breadcrumb = breadcrumbSchema(seo);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema(),
      websiteSchema(),
      pageTypeSchema(seo),
      ...(breadcrumb ? [breadcrumb] : []),
    ],
  };
}