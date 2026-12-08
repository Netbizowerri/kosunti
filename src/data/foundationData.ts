import heroCommunityOutreach from '../assets/images/hero_community_outreach_1796536269492.jpg';
import programmeEducationLagos from '../assets/images/programme_education_lagos_1796536276794.jpg';
import programmeHealthcareClinic from '../assets/images/programme_healthcare_clinic_1796536269937.jpg';
import programmeWomenEmpowerment from '../assets/images/programme_women_empowerment_1796536271838.jpg';
import programmeCommunityWater from '../assets/images/programme_community_water_1796536271846.jpg';

export interface ProgrammeIntervention {
  title: string;
  intro?: string;
  bullets?: string[];
  description?: string;
}

export interface ProgrammeItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  headlineTagline: string;
  subtitle: string;
  leadParagraphs: string[];
  image?: string;
  imageCaption: string;
  imageAlt: string;
  objectives: string[];
  interventionsHeading: string;
  interventions: ProgrammeIntervention[];
  beneficiariesHeading: string;
  beneficiaries: string[];
  partnershipHeading: string;
  partnershipPartners: string[];
  partnershipFocusNote?: string;
  closingSectionTitle: string;
  closingParagraphs: string[];
  locations: string[];
  statutoryNotice?: string;
}

export interface CoreValue {
  index: string;
  name: string;
  description: string;
}

export interface ApproachPrinciple {
  index: string;
  name: string;
  description: string;
}

export const FLUTTERWAVE_DONATION_URL = 'https://flutterwave.com/pay/zgrx4jybbvxu';

export const FOUNDATION_CONTACT = {
  organisationName: 'Koseunti Impact Foundation',
  motto: 'Giving Hope • Creating Impact • Transforming Lives',
  heroTagline: 'Creating Sustainable Communities.',
  founderName: 'Dr. Olajide Akinwunmi Oshodi',
  founderTitle: 'Founder/President, Koseunti Impact Foundation',
  email: 'koseuntiimpactfoundation@gmail.com',
  phone: '+234 803 529 1761',
  phoneHref: 'tel:+2348035291761',
  websiteStatus: 'koif.com.ng',
  // Handles are placeholders pending confirmation of the live accounts.
  social: [
    {
      id: 'facebook',
      label: 'Facebook',
      handle: '@Koseunti Impact Foundation',
      href: 'https://www.facebook.com/KoseuntiImpactFoundation',
    },
    {
      id: 'x',
      label: 'X',
      handle: '@Koseunti Impact Foundation',
      href: 'https://x.com/KoseuntiImpactFoundation',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@Koseunti Impact Foundation',
      href: 'https://www.instagram.com/koseuntiimpactfoundation',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@Koseunti Impact Foundation',
      href: 'https://www.youtube.com/@KoseuntiImpactFoundation',
    },
  ],
  lagosOffice: {
    label: 'Lagos Office',
    addressLine1: '79 Sanni Balogun Street,',
    addressLine2: 'Abule Egba, Lagos State, Nigeria.',
  },
  ogunLocation: {
    label: 'Ogun State Location',
    addressLine1: 'Koseunti, Agoro, Ijoko-Ota,',
    addressLine2: 'Ogun State, Nigeria.',
  },
  bankAccount: {
    bankName: 'First City Monument Bank (FCMB)',
    accountName: 'Koseunti Impact Foundation',
    accountNumber: '2009479673',
  },
} as const;

export const FOUNDATION_IMAGES = {
  logo: 'https://res.cloudinary.com/titznrnk/image/upload/v1796633993/Koseunti.png',
  donateHero:
    'https://res.cloudinary.com/titznrnk/image/upload/v1796634104/WhatsApp_Image_2026-12-07_at_9.51.07_AM_1.jpg',
  heroOutreach: heroCommunityOutreach,
  founderPortrait:
    'https://res.cloudinary.com/titznrnk/image/upload/v1796636282/WhatsApp_Image_2026-12-07_at_8.47.17_AM.jpg',
  education: programmeEducationLagos,
  healthcare: programmeHealthcareClinic,
  womenEmpowerment: programmeWomenEmpowerment,
  communityWater: programmeCommunityWater,

} as const;

export const VISION_STATEMENT =
  'A society where every individual, regardless of background or circumstances, has access to opportunities, dignity, support and the resources needed to live a meaningful and productive life.';

export const MISSION_STATEMENT =
  'To provide humanitarian assistance, promote education, support healthcare initiatives, empower women and young people, strengthen vulnerable families and contribute to sustainable community development.';

export const WHAT_WE_DO_SEVEN = [
  {
    index: '01',
    title: 'Education Support and Child Development.',
    slug: '/programmes/education-support',
  },
  {
    index: '02',
    title: 'Healthcare Support and Medical Assistance.',
    slug: '/programmes/healthcare-support',
  },
  {
    index: '03',
    title: 'Youth Empowerment and Skills Development.',
    slug: '/programmes/youth-women-empowerment',
  },
  {
    index: '04',
    title: 'Women and Family Support.',
    slug: '/programmes/youth-women-empowerment',
  },
  {
    index: '05',
    title: 'Humanitarian and Emergency Assistance.',
    slug: '/programmes/humanitarian-assistance',
  },
  {
    index: '06',
    title: 'Prison Care, Visitation, Counselling and Support.',
    slug: '/programmes/prison-care',
  },
  {
    index: '07',
    title: 'Community Development and Poverty Alleviation.',
    slug: '/programmes/community-development',
  },
];

export const SEVEN_PROGRAMME_PILLARS = [
  {
    index: '01',
    title: 'Education Support and Child Development',
    slug: '/programmes/education-support',
    summary: 'We believe every child deserves an opportunity to learn and build a better future.',
    leadLabel: 'Our education initiatives aim to support disadvantaged children through:',
    bullets: [
      'School bags and educational materials.',
      'Exercise books and writing supplies.',
      'Educational assistance for vulnerable children.',
      'School support initiatives.',
      'Partnerships with schools and educational organisations.',
    ],
  },
  {
    index: '02',
    title: 'Healthcare Support',
    slug: '/programmes/healthcare-support',
    summary:
      'We recognise that access to healthcare is essential for human dignity and community development.',
    leadLabel: 'Our healthcare support initiatives aim to:',
    bullets: [
      'Assist vulnerable individuals with healthcare-related needs.',
      'Support medical outreach initiatives through qualified partners.',
      'Promote health awareness.',
      'Support access to essential medical supplies and services.',
    ],
  },
  {
    index: '03',
    title: 'Youth Empowerment and Skills Development',
    slug: '/programmes/youth-women-empowerment',
    summary:
      'We are committed to helping young people develop the skills and opportunities needed for economic independence.',
    leadLabel: 'Our initiatives include:',
    bullets: [
      'Vocational and technical skills development.',
      'Entrepreneurship support.',
      'Skills acquisition programmes.',
      'Youth development initiatives.',
      'Employment-readiness support.',
    ],
  },
  {
    index: '04',
    title: 'Women and Family Support',
    slug: '/programmes/youth-women-empowerment',
    summary:
      'We recognise the important role women and families play in building stable communities.',
    leadLabel: 'Our programmes seek to:',
    bullets: [
      'Support vulnerable women and mothers.',
      'Assist struggling families.',
      'Promote economic empowerment.',
      'Provide essential welfare assistance.',
      'Encourage family stability and community participation.',
    ],
  },
  {
    index: '05',
    title: 'Humanitarian and Emergency Assistance',
    slug: '/programmes/humanitarian-assistance',
    summary:
      'We provide humanitarian support to individuals and families experiencing hardship.',
    leadLabel: 'Our interventions may include:',
    bullets: [
      'Food distribution.',
      'Essential household supplies.',
      'Support for elderly and vulnerable individuals.',
      'Emergency relief assistance.',
      'Community-based humanitarian interventions.',
    ],
  },
  {
    index: '06',
    title: 'Prison Care, Visitation and Support',
    slug: '/programmes/prison-care',
    summary:
      'Koseunti Impact Foundation recognises the dignity and welfare of people in correctional facilities.',
    leadLabel: 'Our prison care initiative seeks to provide:',
    bullets: [
      'Prison visitation and humanitarian assistance.',
      'Prayer and counselling support.',
      'Welfare assistance where permitted.',
      'Essential supplies for inmates.',
      'Rehabilitation and reintegration support through appropriate partnerships.',
    ],
    footnote:
      'All activities will be undertaken subject to the approval and procedures of relevant correctional authorities.',
  },
  {
    index: '07',
    title: 'Community Development',
    slug: '/programmes/community-development',
    summary: 'We believe stronger communities create better opportunities for everyone.',
    leadLabel: 'Our community development initiatives seek to:',
    bullets: [
      'Identify community needs.',
      'Support vulnerable households.',
      'Promote social welfare.',
      'Encourage community participation.',
      'Build partnerships for sustainable development.',
    ],
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    name: 'Compassion',
    description: 'We serve humanity with kindness, empathy and respect.',
  },
  {
    index: '02',
    name: 'Integrity',
    description: 'We uphold honesty and ethical conduct in our activities.',
  },
  {
    index: '03',
    name: 'Transparency',
    description: 'We promote openness and responsible management of resources.',
  },
  {
    index: '04',
    name: 'Accountability',
    description: 'We accept responsibility for our actions and commitments.',
  },
  {
    index: '05',
    name: 'Service',
    description: 'We are dedicated to improving the lives of people in need.',
  },
  {
    index: '06',
    name: 'Sustainability',
    description: 'We support initiatives that create lasting positive change.',
  },
];

export const OUR_APPROACH_PRINCIPLES: ApproachPrinciple[] = [
  {
    index: '01',
    name: 'Identify',
    description: 'Understand the needs of vulnerable individuals and communities.',
  },
  {
    index: '02',
    name: 'Intervene',
    description: 'Provide practical support through appropriate humanitarian programmes.',
  },
  {
    index: '03',
    name: 'Collaborate',
    description: 'Work with donors, institutions, volunteers and development partners.',
  },
  {
    index: '04',
    name: 'Evaluate',
    description: 'Monitor activities and assess outcomes to improve programme effectiveness.',
  },
];

export const BENEFICIARY_GROUPS: string[] = [
  'Vulnerable and low-income families.',
  'Disadvantaged and out-of-school children.',
  'Women and vulnerable mothers.',
  'Unemployed and disadvantaged youths.',
  'Elderly and underserved individuals.',
  'Inmates and people requiring prison-related support.',
  'Communities affected by poverty and social challenges.',
];

export const PROGRAMMES: ProgrammeItem[] = [
  {
    id: 'education-support',
    index: '01',
    slug: '/programmes/education-support',
    title: 'Education Support',
    shortTitle: 'Education Support',
    headlineTagline: 'Every Child Deserves a Chance to Learn.',
    subtitle:
      'Help disadvantaged children access learning materials and educational opportunities.',
    leadParagraphs: [
      'At Koseunti Impact Foundation, we believe education is one of the most powerful tools for breaking the cycle of poverty, creating opportunities and building a better society.',
      'Unfortunately, many children from vulnerable and low-income families face difficulties accessing basic educational resources because of financial hardship and other social challenges.',
      'Our Education Support Programme is designed to reduce these barriers by providing educational assistance and supporting initiatives that improve learning opportunities for disadvantaged children.',
    ],
    image: FOUNDATION_IMAGES.education,
    imageCaption:
      'Education Support and Child Development — supporting disadvantaged children in Lagos and Ogun States.',
    imageAlt:
      'Children in school uniforms studying together with textbooks and learning materials',
    objectives: [
      'Promote access to educational opportunities for disadvantaged children.',
      'Reduce the burden of educational expenses on vulnerable families.',
      'Provide essential learning materials to children in need.',
      'Encourage school attendance and continued learning.',
      'Support community-based educational initiatives.',
      'Build partnerships with schools, educational institutions and donors.',
    ],
    interventionsHeading: 'Our Educational Interventions',
    interventions: [
      {
        title: 'School Materials Support',
        intro: 'We seek to provide essential educational materials, including:',
        bullets: [
          'School bags.',
          'Exercise books.',
          'Writing materials.',
          'Mathematical sets.',
          'Learning supplies.',
          'Other essential educational resources.',
        ],
      },
      {
        title: 'Support for Vulnerable Children',
        description:
          'We aim to identify children from disadvantaged backgrounds and provide appropriate educational assistance based on available resources and programme priorities.',
      },
      {
        title: 'School Support Initiatives',
        description:
          'We welcome partnerships with schools and educational organisations to identify educational needs and develop practical support initiatives.',
      },
      {
        title: 'Educational Opportunities',
        description:
          'Through partnerships and available resources, we aim to support initiatives that improve access to learning, skills development and educational advancement.',
      },
    ],
    beneficiariesHeading: 'Who Benefits?',
    beneficiaries: [
      'Children from low-income households.',
      'Orphans and vulnerable children.',
      'Disadvantaged schoolchildren.',
      'Children in underserved communities.',
      'Families experiencing financial hardship.',
    ],
    partnershipHeading: 'Our Partnership Opportunities',
    partnershipPartners: [
      'Educational foundations.',
      'Schools and educational institutions.',
      'Publishing and stationery companies.',
      'Corporate organisations.',
      'International charitable organisations.',
      'Individual donors and philanthropists.',
    ],
    partnershipFocusNote:
      'We are particularly interested in partnerships involving school bags, exercise books, writing materials, textbooks, digital learning resources and educational sponsorship.',
    closingSectionTitle: 'Help a Child Build a Better Future',
    closingParagraphs: [
      'Your contribution can help a child access essential educational materials and continue learning.',
      'You can support this programme through financial donations, educational supplies, corporate sponsorship or institutional partnerships.',
      'Education creates opportunity. Opportunity builds confidence. Confidence transforms the future.',
    ],
    locations: ['Lagos State, Nigeria', 'Ogun State, Nigeria'],
  },
  {
    id: 'healthcare-support',
    index: '02',
    slug: '/programmes/healthcare-support',
    title: 'Healthcare Support',
    shortTitle: 'Healthcare Support',
    headlineTagline: 'Promoting Health. Restoring Hope. Supporting Lives.',
    subtitle:
      'Support healthcare outreach and assistance for vulnerable individuals.',
    leadParagraphs: [
      'At Koseunti Impact Foundation, we believe that access to healthcare is essential to human dignity, family stability and community development.',
      'Many vulnerable individuals and low-income families experience difficulties accessing essential healthcare services because of financial challenges and limited resources.',
      'Our Healthcare Support Programme seeks to promote access to healthcare assistance, support community health initiatives and collaborate with qualified healthcare providers to improve the wellbeing of underserved populations.',
    ],
    image: FOUNDATION_IMAGES.healthcare,
    imageCaption:
      'Healthcare Support — promoting health education and supporting medical outreach with qualified healthcare partners.',
    imageAlt:
      'Medical professional checking the blood pressure of an elderly woman during a community healthcare outreach',
    objectives: [
      'Support vulnerable individuals and families facing healthcare challenges.',
      'Promote access to essential healthcare services.',
      'Support medical outreach initiatives through qualified healthcare partners.',
      'Promote health education and awareness.',
      'Assist with essential medical supplies where resources permit.',
      'Encourage partnerships that strengthen community healthcare delivery.',
    ],
    interventionsHeading: 'Our Healthcare Initiatives',
    interventions: [
      {
        title: 'Medical Assistance',
        description:
          'We seek to support vulnerable individuals who require assistance with essential healthcare needs, subject to available resources and appropriate assessment.',
      },
      {
        title: 'Community Medical Outreach',
        description:
          'We welcome partnerships with hospitals, clinics, healthcare professionals and medical organisations to organise community-based medical outreach programmes.',
      },
      {
        title: 'Health Education and Awareness',
        description:
          'We support initiatives that promote awareness of preventive healthcare, personal hygiene, nutrition and healthy living.',
      },
      {
        title: 'Support for Vulnerable Families',
        description:
          'We aim to assist low-income families facing healthcare-related difficulties through appropriate humanitarian interventions.',
      },
      {
        title: 'Essential Medical Supplies',
        description:
          'Through donations and partnerships, we seek to facilitate access to basic medical supplies and healthcare resources for underserved communities.',
      },
    ],
    beneficiariesHeading: 'Our Target Beneficiaries',
    beneficiaries: [
      'Vulnerable and low-income families.',
      'Elderly individuals.',
      'Disadvantaged children.',
      'Women and vulnerable mothers.',
      'People living in underserved communities.',
      'Individuals experiencing financial difficulties accessing healthcare.',
    ],
    partnershipHeading: 'Our Partnership Opportunities',
    partnershipPartners: [
      'Hospitals and healthcare institutions.',
      'Medical professionals and healthcare practitioners.',
      'Pharmaceutical and medical supply companies.',
      'Public health organisations.',
      'International health foundations.',
      'Corporate organisations and philanthropists.',
    ],
    partnershipFocusNote:
      'We are particularly interested in partnerships that support medical outreach, healthcare education, essential medical supplies and assistance for vulnerable families.',
    closingSectionTitle: 'Support Our Healthcare Programme',
    closingParagraphs: [
      'We believe that no individual should be denied dignity and compassion because of financial hardship. Through responsible partnerships and humanitarian interventions, we seek to contribute to healthier families and stronger communities.',
      'Your donation or partnership can help us reach individuals and families who need healthcare assistance. Together, we can promote healthier communities and make a meaningful difference.',
    ],
    locations: ['Lagos State, Nigeria', 'Ogun State, Nigeria'],
  },
  {
    id: 'youth-women-empowerment',
    index: '03',
    slug: '/programmes/youth-women-empowerment',
    title: 'Youth and Women Empowerment',
    shortTitle: 'Youth & Women Empowerment',
    headlineTagline:
      'Developing Skills for Young People. Strengthening Women and Families.',
    subtitle:
      'Help provide skills development and opportunities for economic independence.',
    leadParagraphs: [
      'We are committed to helping young people develop the skills and opportunities needed for economic independence.',
      'At the same time, we recognise the important role women and families play in building stable communities. Our combined Youth Empowerment and Women & Family Support initiatives empower unemployed youths, vulnerable women, and struggling households toward sustainable livelihoods.',
    ],
    image: FOUNDATION_IMAGES.womenEmpowerment,
    imageCaption:
      'Youth Empowerment, Skills Development & Women and Family Support across Lagos and Ogun States.',
    imageAlt:
      'Women and young adults learning vocational tailoring and enterprise skills in a workshop',
    objectives: [
      'Support vocational and technical skills development for unemployed and disadvantaged youths.',
      'Promote entrepreneurship support, skills acquisition programmes, and employment-readiness support.',
      'Support vulnerable women and mothers and assist struggling families.',
      'Promote economic empowerment and provide essential welfare assistance.',
      'Encourage family stability and active community participation.',
    ],
    interventionsHeading: 'Core Empowerment & Family Support Initiatives',
    interventions: [
      {
        title: 'Youth Empowerment and Skills Development',
        intro:
          'We are committed to helping young people develop the skills and opportunities needed for economic independence. Our initiatives include:',
        bullets: [
          'Vocational and technical skills development.',
          'Entrepreneurship support.',
          'Skills acquisition programmes.',
          'Youth development initiatives.',
          'Employment-readiness support.',
        ],
      },
      {
        title: 'Women and Family Support',
        intro:
          'We recognise the important role women and families play in building stable communities. Our programmes seek to:',
        bullets: [
          'Support vulnerable women and mothers.',
          'Assist struggling families.',
          'Promote economic empowerment.',
          'Provide essential welfare assistance.',
          'Encourage family stability and community participation.',
        ],
      },
    ],
    beneficiariesHeading: 'Our Target Beneficiaries',
    beneficiaries: [
      'Unemployed and disadvantaged youths.',
      'Women and vulnerable mothers.',
      'Vulnerable and low-income families.',
      'Underserved households seeking sustainable livelihoods.',
    ],
    partnershipHeading: 'Partnership Opportunities',
    partnershipPartners: [
      'Vocational and technical training institutions.',
      'Corporate organisations and CSR initiatives.',
      'International foundations and development partners.',
      'Philanthropists, mentors, and community leaders.',
    ],
    partnershipFocusNote:
      'We welcome collaboration that expands vocational training, entrepreneurship mentoring, employment-readiness support, and family welfare across Lagos and Ogun States.',
    closingSectionTitle: 'Support Youth and Women Empowerment',
    closingParagraphs: [
      'Your contribution helps equip young people and vulnerable mothers with practical skills, entrepreneurship support, and essential family welfare assistance.',
      'Together, we can empower households toward economic independence and stronger communities.',
    ],
    locations: ['Lagos State, Nigeria', 'Ogun State, Nigeria'],
  },
  {
    id: 'humanitarian-assistance',
    index: '04',
    slug: '/programmes/humanitarian-assistance',
    title: 'Humanitarian Assistance',
    shortTitle: 'Humanitarian Assistance',
    headlineTagline: 'Reaching the Vulnerable. Restoring Dignity. Giving Hope.',
    subtitle:
      'Help vulnerable families and elderly people access essential supplies and welfare support.',
    leadParagraphs: [
      'At Koseunti Impact Foundation, we believe that compassion must be demonstrated through practical action.',
      'Across many communities, individuals and families experience poverty, hunger, unemployment, financial hardship and other difficult circumstances that affect their ability to meet basic needs.',
      'Our Humanitarian Assistance Programme is dedicated to supporting vulnerable people through practical interventions that promote dignity, relief and improved living conditions. We seek to identify individuals and communities facing hardship and provide appropriate assistance through available resources, partnerships and humanitarian support.',
    ],
    image: FOUNDATION_IMAGES.heroOutreach,
    imageCaption:
      'Humanitarian and Emergency Assistance — providing food distribution and essential household supplies.',
    imageAlt:
      'Volunteers distributing food packages and household relief supplies to community members',
    objectives: [
      'Provide humanitarian assistance to vulnerable individuals and families.',
      'Support low-income households experiencing financial hardship.',
      'Promote food security and basic welfare.',
      'Assist elderly and disadvantaged individuals.',
      'Respond to emergency humanitarian needs where resources permit.',
      'Encourage community participation and volunteerism.',
      'Build partnerships that strengthen humanitarian response.',
    ],
    interventionsHeading: 'Our Humanitarian Initiatives',
    interventions: [
      {
        title: 'Food Assistance',
        intro:
          'We seek to provide food items and essential household supplies to vulnerable families and individuals experiencing hardship. Support may include:',
        bullets: [
          'Rice and other staple foods.',
          'Cooking essentials.',
          'Packaged food items.',
          'Household provisions.',
          'Other basic necessities.',
        ],
      },
      {
        title: 'Support for Elderly and Vulnerable Individuals',
        intro:
          'We recognise the importance of caring for elderly people and individuals who may require additional support. Our initiatives seek to provide:',
        bullets: [
          'Food assistance.',
          'Essential household supplies.',
          'Welfare support.',
          'Compassionate visits.',
          'Other appropriate humanitarian assistance.',
        ],
      },
      {
        title: 'Family Welfare Support',
        description:
          'We aim to support struggling households through practical interventions that address immediate welfare needs and promote family stability.',
      },
      {
        title: 'Emergency Humanitarian Assistance',
        description:
          'Where resources and appropriate arrangements permit, we seek to assist individuals and communities experiencing emergencies, displacement, unexpected hardship and other humanitarian challenges.',
      },
      {
        title: 'Community Relief Initiatives',
        description:
          'We welcome partnerships that enable us to organise community-based relief programmes for vulnerable populations.',
      },
    ],
    beneficiariesHeading: 'Our Target Beneficiaries',
    beneficiaries: [
      'Vulnerable and low-income families.',
      'Elderly individuals.',
      'Disadvantaged children.',
      'Widows and vulnerable mothers.',
      'Unemployed individuals.',
      'People experiencing financial hardship.',
      'Underserved communities.',
      'Individuals affected by emergencies.',
    ],
    partnershipHeading: 'Our Partnership Opportunities',
    partnershipPartners: [
      'International humanitarian organisations.',
      'Food and consumer goods companies.',
      'Corporate organisations.',
      'Government humanitarian agencies.',
      'Charitable foundations.',
      'Philanthropists and individual donors.',
      'Community-based organisations.',
    ],
    partnershipFocusNote:
      'We particularly welcome donations and partnerships involving food products, household supplies, emergency relief materials, financial assistance and logistics support.',
    closingSectionTitle: 'Help Us Reach More People',
    closingParagraphs: [
      'We are committed to promoting transparency and responsible management of humanitarian resources. We seek to ensure that assistance reaches intended beneficiaries through appropriate identification, distribution, documentation and monitoring processes.',
      'A food package can support a struggling family. A visit can restore hope to an elderly person. A simple act of kindness can make a meaningful difference. Your support can help us reach more vulnerable individuals and communities.',
    ],
    locations: ['Lagos State, Nigeria', 'Ogun State, Nigeria'],
  },
  {
    id: 'prison-care',
    index: '05',
    slug: '/programmes/prison-care',
    title: 'Prison Care',
    shortTitle: 'Prison Care',
    headlineTagline: 'Dignity, Visitation, Counselling and Welfare Support.',
    subtitle:
      'Support approved prison visitation, counselling and humanitarian welfare initiatives.',
    leadParagraphs: [
      'Koseunti Impact Foundation recognises the dignity and welfare of people in correctional facilities.',
      'Our Prison Care, Visitation, Counselling and Support initiative brings compassion, moral guidance, and practical welfare support to inmates and people requiring prison-related support across Lagos and Ogun States.',
      'All activities are undertaken strictly subject to the approval and procedures of relevant correctional authorities.',
    ],
    imageCaption:
      'Prison Care, Visitation, Counselling and Support — undertaken subject to the approval and procedures of relevant correctional authorities.',
    imageAlt: 'Prison Care, Visitation, Counselling and Support programme framework',
    objectives: [
      'Conduct structured prison visitation and humanitarian assistance.',
      'Provide prayer and counselling support for inmates.',
      'Deliver welfare assistance where permitted by correctional authorities.',
      'Supply essential welfare and hygiene items for inmates.',
      'Support rehabilitation and reintegration through appropriate partnerships.',
    ],
    interventionsHeading: 'Our Prison Care Initiatives',
    interventions: [
      {
        title: 'Prison Visitation and Humanitarian Assistance',
        description:
          'Organised outreach visits to correctional facilities providing compassionate presence, dignity-centred care, and approved welfare materials.',
      },
      {
        title: 'Prayer and Counselling Support',
        description:
          'Providing encouragement, prayer support, and moral counselling aimed at restoring hope and inner resilience.',
      },
      {
        title: 'Essential Supplies and Welfare Assistance',
        description:
          'Where permitted, supplying essential personal care items and welfare provisions to improve daily living conditions for inmates.',
      },
      {
        title: 'Rehabilitation and Reintegration Support',
        description:
          'Working through appropriate partnerships to support post-release rehabilitation, community transition, and skills reintegration.',
      },
    ],
    beneficiariesHeading: 'Who Benefits?',
    beneficiaries: [
      'Inmates and people requiring prison-related support.',
      'Individuals in correctional facilities across Lagos and Ogun States.',
      'People seeking rehabilitation and reintegration pathways.',
    ],
    partnershipHeading: 'Partnership Opportunities',
    partnershipPartners: [
      'Relevant correctional authorities and welfare desks.',
      'Faith-based and community humanitarian organisations.',
      'Charitable foundations and legal/social welfare partners.',
      'Individual donors supporting essential inmate welfare supplies.',
    ],
    partnershipFocusNote:
      'All activities will be undertaken subject to the approval and procedures of relevant correctional authorities.',
    statutoryNotice:
      'All activities will be undertaken subject to the approval and procedures of relevant correctional authorities.',
    closingSectionTitle: 'Support Prison Care and Welfare Initiatives',
    closingParagraphs: [
      'Your generosity enables approved prison visitation, counselling, essential supplies, and rehabilitation partnerships that uphold human dignity.',
    ],
    locations: ['Lagos State, Nigeria', 'Ogun State, Nigeria'],
  },
  {
    id: 'community-development',
    index: '06',
    slug: '/programmes/community-development',
    title: 'Community Development',
    shortTitle: 'Community Development',
    headlineTagline:
      'Stronger Communities. Better Opportunities. Sustainable Development.',
    subtitle:
      'Help strengthen communities through practical support and development activities.',
    leadParagraphs: [
      'At Koseunti Impact Foundation, we believe that sustainable development begins with communities and the people who live in them.',
      'Many underserved communities face challenges including poverty, unemployment, inadequate educational opportunities, limited access to healthcare and insufficient social support.',
      'Our Community Development Programme seeks to address these challenges through practical interventions, community engagement, partnerships and initiatives that improve the wellbeing of individuals and families. We believe that every community deserves opportunities to grow, develop and achieve a better quality of life.',
    ],
    image: FOUNDATION_IMAGES.communityWater,
    imageCaption:
      'Community Development and Poverty Alleviation across Lagos and Ogun States, Nigeria.',
    imageAlt:
      'Community residents gathered safely around a clean water station in an underserved neighbourhood',
    objectives: [
      'Improve the welfare of underserved communities.',
      'Promote access to essential social support.',
      'Support vulnerable households.',
      'Encourage community participation and volunteerism.',
      'Promote education, healthcare and economic opportunities.',
      'Support initiatives that reduce poverty.',
      'Build partnerships for sustainable community development.',
    ],
    interventionsHeading: 'Our Community Development Initiatives',
    interventions: [
      {
        title: 'Community Welfare Support',
        description:
          'We seek to identify vulnerable households and provide appropriate humanitarian assistance based on their needs and available resources.',
      },
      {
        title: 'Poverty Alleviation',
        description:
          'We support initiatives that address the effects of poverty through food assistance, educational support, empowerment and other humanitarian interventions.',
      },
      {
        title: 'Community Education',
        description:
          'We aim to promote educational opportunities through learning materials, school support and partnerships with educational institutions.',
      },
      {
        title: 'Skills and Economic Development',
        description:
          'We welcome initiatives that provide vocational training, entrepreneurship opportunities and skills development for individuals within underserved communities.',
      },
      {
        title: 'Support for Vulnerable Households',
        description:
          'We seek to assist elderly individuals, disadvantaged children, vulnerable women and low-income families through appropriate welfare programmes.',
      },
      {
        title: 'Community Engagement and Volunteerism',
        description:
          'We encourage individuals and community stakeholders to participate in humanitarian activities and contribute towards positive social change.',
      },
    ],
    beneficiariesHeading: 'Our Target Beneficiaries',
    beneficiaries: [
      'Underserved communities.',
      'Low-income households.',
      'Disadvantaged children.',
      'Vulnerable women and families.',
      'Unemployed young people.',
      'Elderly individuals.',
      'People experiencing social and economic hardship.',
    ],
    partnershipHeading: 'Partnership Opportunities',
    partnershipPartners: [
      'Community-based organisations.',
      'Local and international foundations.',
      'Corporate organisations.',
      'Government institutions.',
      'Development agencies.',
      'Educational institutions.',
      'Philanthropists and volunteers.',
    ],
    partnershipFocusNote:
      'We are particularly interested in partnerships involving community welfare, education, healthcare, vocational training, poverty alleviation and sustainable development.',
    closingSectionTitle: 'Build Stronger Communities With Us',
    closingParagraphs: [
      'A stronger community begins when people work together to improve the lives of others. Your donations, partnerships, expertise and volunteer support can help us create meaningful opportunities for underserved communities.',
      'Join Koseunti Impact Foundation in building stronger and more sustainable communities.',
    ],
    locations: ['Lagos State, Nigeria', 'Ogun State, Nigeria'],
  },
];

export const HISTORY_TIMELINE = [
  {
    year: '2013',
    title: 'Established as Olajide Oshodi World Outreach',
    description:
      'Our journey began in 2013 as Olajide Oshodi World Outreach, driven by Dr. Olajide Akinwunmi Oshodi’s commitment to humanitarian service, compassion and community transformation.',
  },
  {
    year: '2013 – 2024',
    title: 'Expanding Humanitarian Outreach Across Communities',
    description:
      'Over the years, the commitment to supporting vulnerable people, disadvantaged children, women, families, and underserved communities across Lagos and Ogun States remained central to our identity.',
  },
  {
    year: '2025',
    title: 'Formally Incorporated as Koseunti Impact Foundation',
    description:
      'In 2025, the organisation was formally incorporated in Nigeria as Koseunti Impact Foundation, providing an institutional framework for expanding its humanitarian programmes, strengthening partnerships and pursuing sustainable community development.',
  },
];

export const PARTNER_ORGANISATION_TYPES = [
  'International foundations',
  'Corporate organisations',
  'Government institutions',
  'Development agencies',
  'Charitable foundations & NGOs',
  'Churches and community organisations',
  'Businesses and private institutions',
  'Philanthropists and volunteers',
];
