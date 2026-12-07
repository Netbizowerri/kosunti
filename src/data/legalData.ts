export interface LegalPageSummary {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  kicker: string;
  statutoryBasis: string;
  effectiveDate: string;
  summary: string;
}

export interface LegalSection {
  id: string;
  index: string;
  heading: string;
  paragraphs: string[];
  bullets?: { label?: string; text: string }[];
}

export const LEGAL_LAST_UPDATED = 'January 2026';

export const LEGAL_PAGES: LegalPageSummary[] = [
  {
    id: 'privacy-policy',
    slug: '/privacy-policy',
    title: 'Privacy Policy',
    shortTitle: 'Privacy Policy',
    kicker: 'Data Protection · NDPA 2023',
    statutoryBasis: 'Nigeria Data Protection Act (NDPA) 2023 & NDPC Regulations',
    effectiveDate: LEGAL_LAST_UPDATED,
    summary:
      'How Koseunti Impact Foundation collects, uses, safeguards, and honours your rights over personal data collected through this website, donations, and outreach enquiries.',
  },
  {
    id: 'terms-of-use',
    slug: '/terms-of-use',
    title: 'Terms of Use',
    shortTitle: 'Terms of Use',
    kicker: 'Website Terms · Nigerian Law',
    statutoryBasis: 'Laws of the Federal Republic of Nigeria & Cybercrimes Act 2015 (as amended 2024)',
    effectiveDate: LEGAL_LAST_UPDATED,
    summary:
      'Conditions governing access to our website, intellectual property, acceptable conduct, online donation pledges, external links, and liability limitations.',
  },
  {
    id: 'cookie-policy',
    slug: '/cookie-policy',
    title: 'Cookie & Tracking Policy',
    shortTitle: 'Cookie Policy',
    kicker: 'Digital Privacy · E-Privacy',
    statutoryBasis: 'Nigeria Data Protection Act (NDPA) 2023',
    effectiveDate: LEGAL_LAST_UPDATED,
    summary:
      'Transparent disclosure of essential browser cookies, local storage preferences, and how you can manage or disable non-essential technologies.',
  },
  {
    id: 'donation-policy',
    slug: '/donation-policy',
    title: 'Donation, Refund & AML Policy',
    shortTitle: 'Donation & AML Policy',
    kicker: 'Financial Stewardship · SCUML',
    statutoryBasis: 'Money Laundering (Prevention & Prohibition) Act 2022 & SCUML',
    effectiveDate: LEGAL_LAST_UPDATED,
    summary:
      'Official FCMB bank account and Flutterwave payment disclosures, fund designation rules, anti-money laundering due diligence, and donation refund procedures.',
  },
  {
    id: 'safeguarding-policy',
    slug: '/safeguarding-policy',
    title: 'Safeguarding & Child Protection Policy',
    shortTitle: 'Safeguarding Policy',
    kicker: 'Humanitarian Ethics · PSEAH',
    statutoryBasis: "Child's Rights Act 2003, Lagos & Ogun Child Rights Laws & VAPP Act 2015",
    effectiveDate: LEGAL_LAST_UPDATED,
    summary:
      'Zero-tolerance protection standards for disadvantaged children, women, elderly beneficiaries, and correctional facility inmates, plus ethical media and reporting channels.',
  },
  {
    id: 'legal-governance',
    slug: '/legal-governance',
    title: 'Governance & Legal Disclosures',
    shortTitle: 'Governance & Disclosures',
    kicker: 'Institutional Compliance · CAC',
    statutoryBasis: 'Companies and Allied Matters Act (CAMA) 2020 — Part F (Incorporated Trustees)',
    effectiveDate: LEGAL_LAST_UPDATED,
    summary:
      'Incorporation background in Nigeria (2025), registered operating locations in Lagos and Ogun States, accountability standards, and regulatory oversight.',
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'data-controller',
    index: '01',
    heading: 'Identity of the Data Controller',
    paragraphs: [
      'Koseunti Impact Foundation ("the Foundation", "we", "us", or "our") is a humanitarian and community development organisation established in 2013 as Olajide Oshodi World Outreach and formally incorporated in Nigeria in 2025, with offices and outreach locations in Lagos State (79 Sanni Balogun Street, Abule Egba, Lagos State) and Ogun State (Koseunti, Agoro, Ijoko-Ota, Ogun State).',
      'For the purposes of the Nigeria Data Protection Act (NDPA) 2023 and applicable international data protection standards, Koseunti Impact Foundation acts as the Data Controller responsible for personal data submitted through this website and our related online communications.',
    ],
  },
  {
    id: 'data-collected',
    index: '02',
    heading: 'Categories of Personal Data We Collect',
    paragraphs: [
      'We collect only the personal data necessary to respond to enquiries, coordinate volunteers and partnerships, record donation pledges, and uphold donor and beneficiary accountability:',
    ],
    bullets: [
      {
        label: 'Donor & Contribution Details',
        text: 'Full name, optional organisation name, email address, phone number, country, donation amount, currency, programme to support, and optional message provided via our donation form or bank transfer confirmation.',
      },
      {
        label: 'Contact, Volunteer & Partnership Enquiries',
        text: 'Full name, email address, phone number, optional organisation, country, subject of inquiry, and message content submitted through our Contact or Partner pages.',
      },
      {
        label: 'Technical & Browser Preferences',
        text: 'Essential device and cookie preference settings stored locally in your browser so the website renders reliably on desktop and mobile devices.',
      },
    ],
  },
  {
    id: 'lawful-basis',
    index: '03',
    heading: 'Lawful Bases for Processing (Section 25, NDPA 2023)',
    paragraphs: [
      'Under Section 25 of the Nigeria Data Protection Act 2023, we process personal data only where a lawful basis applies:',
    ],
    bullets: [
      {
        label: 'Consent',
        text: 'When you voluntarily submit a contact message, volunteer inquiry, partnership proposal, donation form, or optional cookie setting.',
      },
      {
        label: 'Legal & Regulatory Obligation',
        text: 'To fulfil financial record-keeping, anti-money laundering (SCUML/EFCC), and statutory corporate compliance duties in Nigeria.',
      },
      {
        label: 'Legitimate Charitable Interests',
        text: 'To manage humanitarian communications responsibly, prevent fraud, and ensure safe and reliable website operation.',
      },
    ],
  },
  {
    id: 'how-we-use',
    index: '04',
    heading: 'How We Use Your Information & Strict No-Sale Rule',
    paragraphs: [
      'Koseunti Impact Foundation respects the privacy of donors and beneficiaries. We never sell, rent, or trade personal data to third parties. We use personal information strictly to:',
    ],
    bullets: [
      { text: 'Acknowledge donations, maintain accurate contribution records, and provide updates where applicable.' },
      { text: 'Respond to general inquiries, partnership requests, volunteer applications, and community referrals.' },
      { text: 'Maintain statutory audit, compliance, and platform security records.' },
    ],
  },
  {
    id: 'payments-third-parties',
    index: '05',
    heading: 'Payment Security & Flutterwave Integration',
    paragraphs: [
      'We do not display secret API keys, store credit/debit card numbers, or handle private banking credentials on this public website. Direct Nigerian bank transfers are received into our official First City Monument Bank (FCMB) account (Account Number: 2009479673).',
      'International and online card/payment contributions are processed externally through our verified Flutterwave payment platform (https://flutterwave.com/pay/zgrx4jybbvxu), which operates under its own security and privacy controls.',
    ],
  },
  {
    id: 'retention-security',
    index: '06',
    heading: 'Data Retention & Security Safeguards',
    paragraphs: [
      'We retain personal data only for as long as needed for the purpose collected or as required under Nigerian law (including statutory financial record retention periods). We apply appropriate organisational and technical safeguards to protect personal data against unauthorised access, alteration, or loss.',
    ],
  },
  {
    id: 'your-rights',
    index: '07',
    heading: 'Your Data Subject Rights (Part VI, NDPA 2023)',
    paragraphs: [
      'Under the Nigeria Data Protection Act 2023, you have the right to request access to your personal data, request correction of inaccurate data, request erasure where legally permissible, withdraw consent, or lodge a complaint with the Nigeria Data Protection Commission (NDPC).',
      'To exercise any privacy right or ask a question about how we handle data, contact us at koseuntiimpactfoundation@gmail.com or +234 803 529 1761.',
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    index: '01',
    heading: 'Acceptance of These Terms',
    paragraphs: [
      'By accessing or using the website of Koseunti Impact Foundation, you agree to comply with these Terms of Use alongside our Privacy Policy, Cookie Policy, and Donation Policy.',
      'Koseunti Impact Foundation evolved from Olajide Oshodi World Outreach (established 2013) and was formally incorporated in Nigeria in 2025 under the leadership of Founder and President Dr. Olajide Akinwunmi Oshodi.',
    ],
  },
  {
    id: 'charitable-purpose',
    index: '02',
    heading: 'Informational & Humanitarian Purpose',
    paragraphs: [
      'Content published on this website—covering education support, healthcare support, youth and women empowerment, humanitarian assistance, prison care, and community development—is provided to inform donors, partners, volunteers, and community stakeholders.',
      'Health awareness and medical outreach descriptions on this website do not replace individual medical diagnosis or advice from qualified healthcare practitioners.',
    ],
  },
  {
    id: 'intellectual-property',
    index: '03',
    heading: 'Intellectual Property',
    paragraphs: [
      'All content, brand marks, text, and photographs published on this website belong to Koseunti Impact Foundation or are used with permission and are protected under the Copyright Act of the Federal Republic of Nigeria.',
      'You may share or reference content for non-commercial informational or humanitarian purposes with proper attribution, but you may not misuse our name or materials for unauthorised fundraising or misrepresentation.',
    ],
  },
  {
    id: 'acceptable-use',
    index: '04',
    heading: 'Acceptable Use & Nigerian Cybercrimes Compliance',
    paragraphs: [
      'Users must comply with the Cybercrimes (Prohibition, Prevention, etc.) Act 2015 (as amended 2024) and all applicable Nigerian laws. You must not impersonate Koseunti Impact Foundation, collect unauthorised funds in our name, submit false form entries, or interfere with website security.',
    ],
  },
  {
    id: 'official-fundraising',
    index: '05',
    heading: 'Official Donation Channels',
    paragraphs: [
      'Official financial contributions to Koseunti Impact Foundation are accepted exclusively via our published Nigerian bank account (First City Monument Bank (FCMB), Account Name: Koseunti Impact Foundation, Account Number: 2009479673) or our verified Flutterwave payment link (https://flutterwave.com/pay/zgrx4jybbvxu).',
    ],
  },
  {
    id: 'governing-law',
    index: '06',
    heading: 'Governing Law & Contact',
    paragraphs: [
      'These Terms of Use are governed by the laws of the Federal Republic of Nigeria. For questions regarding these Terms, contact koseuntiimpactfoundation@gmail.com or +234 803 529 1761.',
    ],
  },
];

export const COOKIE_SECTIONS: LegalSection[] = [
  {
    id: 'what-are-cookies',
    index: '01',
    heading: 'What Are Cookies & Local Storage?',
    paragraphs: [
      'Cookies and browser local storage help websites function reliably and remember your basic privacy preferences without storing intrusive tracking profiles.',
      'Koseunti Impact Foundation does not operate third-party advertising networks or sell visitor browsing activity.',
    ],
  },
  {
    id: 'categories',
    index: '02',
    heading: 'Categories Used on This Website',
    paragraphs: [
      'In line with the Nigeria Data Protection Act (NDPA) 2023, storage technologies used on this website fall into the following categories:',
    ],
    bullets: [
      {
        label: 'Strictly Necessary Storage (Always Active)',
        text: 'Essential for website navigation, form handling, and remembering your cookie consent choice (kif_cookie_consent_v1).',
      },
      {
        label: 'Functional Preferences (Optional)',
        text: 'Remembers convenience display settings such as preferred donation currency.',
      },
      {
        label: 'Aggregated Performance Insights (Optional)',
        text: 'Helps evaluate general page loading reliability on mobile and desktop networks without tracking individuals across unrelated sites.',
      },
    ],
  },
  {
    id: 'third-party-payment',
    index: '03',
    heading: 'Flutterwave Payment Platform Cookies',
    paragraphs: [
      'When you proceed to make an online payment via our external Flutterwave checkout link (https://flutterwave.com/pay/zgrx4jybbvxu), Flutterwave may set essential security and fraud-prevention cookies governed by Flutterwave’s own privacy and cookie notices.',
    ],
  },
  {
    id: 'managing-cookies',
    index: '04',
    heading: 'Managing Your Preferences',
    paragraphs: [
      'You can update your optional settings at any time using the Preference Manager above or adjust cookie permissions directly in your web browser settings.',
    ],
  },
];

export const DONATION_SECTIONS: LegalSection[] = [
  {
    id: 'official-channels',
    index: '01',
    heading: 'Official Donation Channels',
    paragraphs: [
      'To protect donors and uphold full financial accountability, Koseunti Impact Foundation receives monetary contributions solely through our verified institutional channels:',
    ],
    bullets: [
      {
        label: 'Bank Transfer – Nigeria',
        text: 'Bank: First City Monument Bank (FCMB) · Account Name: Koseunti Impact Foundation · Account Number: 2009479673. Please use your name or organisation’s name as the transfer narration where possible.',
      },
      {
        label: 'International & Online Donations',
        text: 'Processed securely through our approved Flutterwave donation platform (https://flutterwave.com/pay/zgrx4jybbvxu), allowing donors to select from currencies and payment methods supported by our verified Flutterwave account.',
      },
    ],
  },
  {
    id: 'donor-accountability',
    index: '02',
    heading: 'Donor Accountability & Fund Designation',
    paragraphs: [
      'Koseunti Impact Foundation is committed to transparency, integrity and responsible management of donations. We aim to:',
    ],
    bullets: [
      { text: 'Use donations for their stated humanitarian and programme purposes.' },
      { text: 'Maintain appropriate records of contributions and expenditure.' },
      { text: 'Document supported activities and project implementation.' },
      { text: 'Provide updates and reports where applicable.' },
      { text: 'Communicate responsibly with donors and partners.' },
      { text: 'Respect the privacy of donors and beneficiaries.' },
    ],
  },
  {
    id: 'designated-gifts',
    index: '03',
    heading: 'Designated Contributions & Tax Notice',
    paragraphs: [
      'Where a donation is made for a specific programme or project (Education Support, Healthcare Support, Youth and Women Empowerment, Humanitarian Assistance, Prison Care, or Community Development), we endeavour to use it for the agreed purpose and communicate relevant progress.',
      'Tax Status Notice: Donations to Koseunti Impact Foundation are NOT described or represented as tax-deductible in Nigeria or internationally unless formally confirmed under applicable tax law for a specific jurisdiction. Donors should consult their independent tax adviser regarding tax treatment.',
    ],
  },
  {
    id: 'scuml-aml',
    index: '04',
    heading: 'Anti-Money Laundering (AML/CFT) & SCUML Standards',
    paragraphs: [
      'As an incorporated non-profit organisation operating in Nigeria, Koseunti Impact Foundation adheres to the Money Laundering (Prevention and Prohibition) Act 2022 and regulatory expectations of the Special Control Unit Against Money Laundering (SCUML). We reserve the right to verify donor identity for institutional or significant transfers and to decline any contribution incompatible with our ethical or legal obligations.',
    ],
  },
  {
    id: 'refund-contact',
    index: '05',
    heading: 'Donation Errors, Refunds & Contribution Enquiries',
    paragraphs: [
      'If you made an accidental duplicate transfer or clerical error in your contribution amount, please contact our team promptly within fourteen (14) days via koseuntiimpactfoundation@gmail.com or +234 803 529 1761 with your transfer details or Flutterwave payment reference so we can review and assist.',
    ],
  },
];

export const SAFEGUARDING_SECTIONS: LegalSection[] = [
  {
    id: 'zero-tolerance',
    index: '01',
    heading: 'Safeguarding & Human Dignity Commitment',
    paragraphs: [
      'Koseunti Impact Foundation works with vulnerable and low-income families, disadvantaged and out-of-school children, women and vulnerable mothers, unemployed youths, elderly individuals, and inmates requiring prison-related support.',
      'We maintain zero tolerance for abuse, neglect, harassment, exploitation, or mistreatment of any beneficiary, child, or community member by any staff member, volunteer, trustee, or partner.',
    ],
  },
  {
    id: 'legal-alignment',
    index: '02',
    heading: 'Alignment With Nigerian Protection Laws',
    paragraphs: [
      'Our safeguarding practices reflect applicable Nigerian statutes and state regulations, including:',
    ],
    bullets: [
      { label: "Child's Rights Act (2003)", text: 'Including the Lagos State Child’s Rights Law and Ogun State Child Rights Law governing all Education Support and child welfare initiatives.' },
      { label: 'Violence Against Persons (Prohibition) Act (VAPP) 2015', text: 'Upholding zero tolerance for violence, abuse, or exploitation across Women and Family Support activities.' },
      { label: 'Correctional Authorities Procedures', text: 'All Prison Care visitation, counselling, and welfare activities are undertaken strictly subject to the approval and procedures of relevant correctional authorities.' },
    ],
  },
  {
    id: 'ethical-privacy',
    index: '03',
    heading: 'Privacy & Dignity of Beneficiaries',
    paragraphs: [
      'We respect the privacy and dignity of donors and beneficiaries in all programme documentation, photography, community visits, and public communications.',
    ],
  },
  {
    id: 'reporting',
    index: '04',
    heading: 'Reporting a Safeguarding Concern',
    paragraphs: [
      'Anyone wishing to report a safeguarding concern or policy breach may contact the Foundation directly and confidentially at koseuntiimpactfoundation@gmail.com or +234 803 529 1761.',
    ],
  },
];

export const GOVERNANCE_SECTIONS: LegalSection[] = [
  {
    id: 'incorporation-status',
    index: '01',
    heading: 'Incorporation History & Legal Status',
    paragraphs: [
      'Koseunti Impact Foundation began its humanitarian journey in 2013 as Olajide Oshodi World Outreach under Founder and President Dr. Olajide Akinwunmi Oshodi. In 2025, the organisation was formally incorporated in the Federal Republic of Nigeria as Koseunti Impact Foundation, providing an institutional framework for expanding its humanitarian programmes, strengthening partnerships, and pursuing sustainable community development.',
    ],
  },
  {
    id: 'registered-locations',
    index: '02',
    heading: 'Areas of Operation & Physical Locations',
    paragraphs: [
      'Our humanitarian activities currently focus on Lagos State and Ogun State, Nigeria, with physical coordination locations at:',
    ],
    bullets: [
      { label: 'Lagos Office', text: '79 Sanni Balogun Street, Abule Egba, Lagos State, Nigeria.' },
      { label: 'Ogun State Location', text: 'Koseunti, Agoro, Ijoko-Ota, Ogun State, Nigeria.' },
    ],
  },
  {
    id: 'institutional-values',
    index: '03',
    heading: 'Governance Principles & Values',
    paragraphs: [
      'Our work is guided by Compassion, Integrity, Transparency, Accountability, Service, and Sustainability. We maintain accurate records of contributions and expenditure, document supported activities, and respect the privacy of donors and beneficiaries.',
    ],
  },
  {
    id: 'official-contact',
    index: '04',
    heading: 'Official Governance & Compliance Contact',
    paragraphs: [
      'For regulatory enquiries, institutional partnership verification, or legal correspondence, please contact Koseunti Impact Foundation at koseuntiimpactfoundation@gmail.com or +234 803 529 1761.',
    ],
  },
];
