/**
 * Single source of truth for search-engine and social metadata.
 *
 * Consumed twice: at build time by `scripts/prerender.mjs` (which writes real
 * <head> markup into each route's static HTML) and at runtime by `usePageMeta`
 * (which keeps tags correct for client-side navigation). Keeping one table
 * means the two can never drift.
 */

import { FOUNDATION_CONTACT, FOUNDATION_IMAGES } from './foundationData';

/** Canonical origin. Every absolute URL on the site derives from this. */
export const SITE_ORIGIN = 'https://koif.com.ng';

export const SITE_NAME = 'Koseunti Impact Foundation';

export const SITE_SHORT_NAME = 'KIF';

/** Default share image. Overridden per page where a better one exists. */
export const DEFAULT_OG_IMAGE = FOUNDATION_IMAGES.heroOutreach;

/** Organisation-level facts reused across pages and JSON-LD. */
export const ORG = {
  name: FOUNDATION_CONTACT.organisationName,
  legalName: 'Koseunti Impact Foundation',
  motto: FOUNDATION_CONTACT.motto,
  founded: '2013',
  incorporated: '2025',
  email: FOUNDATION_CONTACT.email,
  phone: FOUNDATION_CONTACT.phone,
  founder: FOUNDATION_CONTACT.founderName,
  founderTitle: FOUNDATION_CONTACT.founderTitle,
  socialUrls: FOUNDATION_CONTACT.social.map((s) => s.href),
  /** Both service areas, as PostalAddress regions for the NGO schema. */
  areasServed: ['Lagos State', 'Ogun State', 'Nigeria'],
} as const;

export interface PageSeo {
  /** Route path this metadata belongs to. `/` is the home page. */
  path: string;
  /** <title> and og:title. Keep under ~60 characters where possible. */
  title: string;
  /** Meta description and og:description. Aim for 140–160 characters. */
  description: string;
  /** Supplementary keywords. Google ignores the meta keywords tag; this exists
   *  for internal consistency and for the prerendered head. */
  keywords: string[];
  /** 1200×630 share image. Falls back to DEFAULT_OG_IMAGE. */
  ogImage?: string;
  /** Breadcrumb trail, rendered as BreadcrumbList JSON-LD. */
  breadcrumbs?: { name: string; path: string }[];
  /** JSON-LD emitted alongside the shared Organization graph. */
  schema?: 'WebPage' | 'Article' | 'FAQPage' | 'ContactPage' | 'DonationPage' | 'AboutPage';
  /** Exclude from the sitemap. Used for the 404 page only. */
  noindex?: boolean;
}

/**
 * Per-route metadata. Titles lead with the searchable phrase and carry the
 * brand last, which is how results truncate readably.
 */
export const PAGE_SEO: PageSeo[] = [
  {
    path: '/',
    title: 'Humanitarian & Community Development Foundation in Nigeria',
    description:
      'Koseunti Impact Foundation is a Nigerian humanitarian nonprofit serving vulnerable individuals and communities across Lagos and Ogun States through education, healthcare and relief work.',
    keywords: [
      'humanitarian foundation Nigeria',
      'community development organisation Lagos',
      'nonprofit Nigeria',
      'charity Lagos State',
      'NGO Nigeria',
    ],
    schema: 'WebPage',
  },
  {
    path: '/about',
    title: 'About Us — Our Story, Commitment and Impact',
    description:
      'Founded in 2013 as Olajide Oshodi World Outreach and incorporated in Nigeria in 2025, Koseunti Impact Foundation explains who we are, how we work and what we have delivered.',
    keywords: [
      'about Koseunti Impact Foundation',
      'Nigerian humanitarian nonprofit history',
      'registered NGO Nigeria',
      'Olajide Oshodi World Outreach',
    ],
    schema: 'AboutPage',
  },
  {
    path: '/mission-vision',
    title: 'Our Mission and Vision',
    description:
      'Read the mission and vision guiding Koseunti Impact Foundation: creating opportunities, restoring hope and improving quality of life for people in need across Nigeria.',
    keywords: [
      'foundation mission and vision Nigeria',
      'Koseunti Impact Foundation mission',
      'humanitarian mission statement',
    ],
  },
  {
    path: '/programmes',
    title: 'Our Programmes — Education, Health, Relief and Empowerment',
    description:
      'Six active programmes covering education support, healthcare, youth and women empowerment, humanitarian relief, prison care and community development in Lagos and Ogun States.',
    keywords: [
      'NGO programmes Nigeria',
      'education support Nigeria',
      'healthcare assistance Nigeria',
      'youth empowerment Lagos',
      'community development programmes',
    ],
  },
  {
    path: '/programmes/education-support',
    title: 'Education Support Programme — School Materials for Vulnerable Children',
    description:
      'Help disadvantaged children in Lagos and Ogun States access learning materials, school support and educational opportunities through our Education Support Programme.',
    keywords: [
      'education support Nigeria',
      'school materials donation Nigeria',
      'child education charity Lagos',
      'educational assistance disadvantaged children',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Programmes', path: '/programmes' },
      { name: 'Education Support', path: '/programmes/education-support' },
    ],
  },
  {
    path: '/programmes/healthcare-support',
    title: 'Healthcare Support Programme — Medical Assistance and Outreach',
    description:
      'Community medical outreach, essential medical supplies and health education for vulnerable families who cannot afford care, delivered across Lagos and Ogun States.',
    keywords: [
      'healthcare support Nigeria',
      'medical outreach Lagos',
      'medical assistance charity Nigeria',
      'free health screening Nigeria',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Programmes', path: '/programmes' },
      { name: 'Healthcare Support', path: '/programmes/healthcare-support' },
    ],
  },
  {
    path: '/programmes/youth-women-empowerment',
    title: 'Youth and Women Empowerment — Skills Training and Family Support',
    description:
      'Skills development for unemployed young people, support for women and vulnerable families, and pathways out of poverty through the Youth and Women Empowerment Programme.',
    keywords: [
      'youth empowerment Nigeria',
      'women empowerment Lagos',
      'skills acquisition training Nigeria',
      'poverty alleviation programmes Nigeria',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Programmes', path: '/programmes' },
      { name: 'Youth and Women Empowerment', path: '/programmes/youth-women-empowerment' },
    ],
  },
  {
    path: '/programmes/humanitarian-assistance',
    title: 'Humanitarian Assistance — Emergency Relief and Food Support',
    description:
      'Practical humanitarian relief for individuals, families and communities hit by hardship: food support, essential supplies and emergency assistance across Nigeria.',
    keywords: [
      'humanitarian assistance Nigeria',
      'emergency relief Nigeria',
      'food support charity Lagos',
      'disaster relief NGO Nigeria',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Programmes', path: '/programmes' },
      { name: 'Humanitarian Assistance', path: '/programmes/humanitarian-assistance' },
    ],
  },
  {
    path: '/programmes/prison-care',
    title: 'Prison Care Programme — Visitation, Counselling and Reintegration',
    description:
      'Pastoral visitation, counselling, welfare support and reintegration assistance for inmates and their families through the Prison Care Programme.',
    keywords: [
      'prison care ministry Nigeria',
      'prison visitation support',
      'inmate rehabilitation Nigeria',
      'prisoner reintegration charity',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Programmes', path: '/programmes' },
      { name: 'Prison Care', path: '/programmes/prison-care' },
    ],
  },
  {
    path: '/programmes/community-development',
    title: 'Community Development Programme — Poverty Alleviation and Water',
    description:
      'Sustainable community development in Lagos and Ogun States: water access, infrastructure support and poverty alleviation led with, not for, local communities.',
    keywords: [
      'community development Nigeria',
      'poverty alleviation Lagos',
      'rural water access Nigeria',
      'sustainable community projects',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Programmes', path: '/programmes' },
      { name: 'Community Development', path: '/programmes/community-development' },
    ],
  },
  {
    path: '/projects-impact',
    title: 'Projects and Impact — What We Have Delivered',
    description:
      'Documented projects and measurable outcomes from Koseunti Impact Foundation across Lagos and Ogun States since 2013, programme by programme.',
    keywords: [
      'NGO impact report Nigeria',
      'charity projects Lagos',
      'humanitarian project outcomes',
      'foundation transparency Nigeria',
    ],
  },
  {
    path: '/partners-sponsors',
    title: 'Partners and Sponsors — Work With Our Foundation',
    description:
      'Partner with Koseunti Impact Foundation as a corporate organisation, foundation, NGO, government agency or philanthropic body. Corporate sponsorship and collaboration enquiries.',
    keywords: [
      'NGO partnership Nigeria',
      'corporate sponsorship charity',
      'foundation partnership Lagos',
      'CSR partner Nigeria',
    ],
  },
  {
    path: '/donate',
    title: 'Donate to a Nigerian Humanitarian Foundation',
    description:
      'Support education, healthcare and relief work in Lagos and Ogun States. Donate in NGN, USD, GBP or EUR by card or bank transfer, and direct your gift to a programme.',
    keywords: [
      'donate to charity Nigeria',
      'charity donation Lagos',
      'give to NGO Nigeria',
      'bank transfer donation Nigeria',
      'Flutterwave donation',
    ],
    schema: 'DonationPage',
  },
  {
    path: '/contact',
    title: 'Contact Koseunti Impact Foundation',
    description:
      'Reach the Koseunti Impact Foundation secretariat in Lagos for donations, partnerships, volunteering, beneficiary enquiries and media requests.',
    keywords: [
      'contact Koseunti Impact Foundation',
      'NGO contact Lagos',
      'volunteer with NGO Nigeria',
      'charity enquiry Nigeria',
    ],
    schema: 'ContactPage',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    description:
      'How Koseunti Impact Foundation collects, uses, retains and protects personal data, and how to exercise your rights under the Nigeria Data Protection Act 2023.',
    keywords: ['privacy policy', 'NDPA 2023', 'Nigeria data protection'],
    schema: 'WebPage',
  },
  {
    path: '/terms-of-use',
    title: 'Terms of Use',
    description:
      'The terms governing use of the Koseunti Impact Foundation website, including acceptable use, intellectual property and liability limits under Nigerian law.',
    keywords: ['terms of use', 'website terms Nigeria'],
    schema: 'WebPage',
  },
  {
    path: '/cookie-policy',
    title: 'Cookie & Tracking Policy',
    description:
      'What cookies and similar technologies this site uses, why, how long they last, and how to control or withdraw your consent.',
    keywords: ['cookie policy', 'tracking consent Nigeria', 'GDPR-style consent'],
    schema: 'WebPage',
  },
  {
    path: '/donation-policy',
    title: 'Donation, Refund and Anti-Money Laundering Policy',
    description:
      'How donations are acknowledged, allocated and refunded, and the donor due-diligence measures we apply to satisfy Nigerian AML/CFT requirements.',
    keywords: [
      'charity donation policy',
      'refund policy Nigeria',
      'AML/CFT compliance NGO',
      'donor due diligence',
    ],
    schema: 'WebPage',
  },
  {
    path: '/safeguarding-policy',
    title: 'Safeguarding and Child Protection Policy',
    description:
      'Our commitments to the safety, dignity and protection of children and vulnerable adults we serve, including reporting, vetting and staff conduct requirements.',
    keywords: [
      'safeguarding policy NGO',
      'child protection policy Nigeria',
      'victim care standards',
    ],
    schema: 'WebPage',
  },
  {
    path: '/legal-governance',
    title: 'Governance and Legal Disclosures',
    description:
      'Corporate registration, Board of Trustees governance, regulatory authorities and statutory disclosures for Koseunti Impact Foundation in Nigeria.',
    keywords: [
      'NGO governance Nigeria',
      'CAC Incorporated Trustees',
      'CAMA 2020 Part F',
      'charity regulatory disclosures',
    ],
    schema: 'WebPage',
  },
  {
    path: '/404',
    title: 'Page Not Found',
    description:
      'The page you requested does not exist. Navigate to the Foundation’s main sections or contact the secretariat.',
    keywords: [],
    noindex: true,
  },
];

/** Route metadata keyed by path, for direct lookup. */
export const PAGE_SEO_BY_PATH: Record<string, PageSeo> = Object.fromEntries(
  PAGE_SEO.map((entry) => [entry.path, entry]),
);

/** The home page entry. */
export const HOME_SEO = PAGE_SEO_BY_PATH['/']!;

/** The 404 entry, used as the fallback for any unmatched route. */
export const NOT_FOUND_SEO = PAGE_SEO_BY_PATH['/404']!;

/** Absolute canonical URL for a route path. */
export function canonicalUrl(path: string): string {
  const clean = path === '/' ? '/' : path.replace(/\/+$/, '');
  return `${SITE_ORIGIN}${clean}`;
}

/**
 * Metadata for a route path.
 *
 * An unmatched path resolves to the 404 entry rather than the home page: a
 * stale or mistyped URL should be marked `noindex` instead of inheriting the
 * home page's canonical, which would tell crawlers to consolidate an
 * unrelated URL onto the front page.
 */
export function seoForPath(path: string): PageSeo {
  return PAGE_SEO_BY_PATH[path] ?? NOT_FOUND_SEO;
}

/** Routes that should appear in sitemap.xml. */
export function sitemapPaths(): string[] {
  return PAGE_SEO.filter((entry) => !entry.noindex).map((entry) => entry.path);
}