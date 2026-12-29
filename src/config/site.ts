export const SITE = {
  name: 'desigrs.cloud',
  brand: 'Desigrs',
  host: 'desigrs.cloud',
  url: 'https://desigrs.cloud',
  title: 'desigrs.cloud | Premium Domain for Sale | Desigrs',
  description:
    'desigrs.cloud is a premium .cloud domain for sale for cloud-native design platforms, design systems, and AI creative infrastructure. Serious offers considered — inquire today.',
  email: 'sales@desertrich.com',
  locale: 'en_US',
  publishedDate: '2026-08-02',
  modifiedDate: '2026-09-28',
  googleSiteVerification: 'q56CY406UC7wPzvbR1K4C2zZgfTlzcVzKGe-rULE1wk',
  keywords:
    'buy .cloud domains, domain marketplace, desigrs.cloud for sale, premium domain names, investment domains, design domain for sale, cloud design platforms, brandable domain',
} as const;

export const HERO_IMAGE = '/hero.jpg';
export const OG_IMAGE = `${SITE.url}/og.png`;

function mailto(subject: string, body: string) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const MAKE_OFFER_MAILTO = mailto(
  'Offer: desigrs.cloud',
  'Hello,\n\nI would like to make an offer on desigrs.cloud.\n\nOffer amount (USD):\nIntended use:\nTimeline:\n\nThank you.',
);

export const CONTACT_AGENT_MAILTO = mailto(
  'Offer: desigrs.cloud',
  'Hello,\n\nI am interested in acquiring desigrs.cloud.\n\nIntended use:\nBudget range:\nTimeline:\n\nThank you.',
);

/** @deprecated Prefer MAKE_OFFER_MAILTO / CONTACT_AGENT_MAILTO */
export const ACQUISITION_MAILTO = CONTACT_AGENT_MAILTO;

export const PORTFOLIO = [
  {
    name: 'desigrs.cloud',
    tld: '.cloud',
    length: 7,
    category: 'brandable' as const,
    keywords: ['design', 'cloud', 'platforms'],
    href: '/',
    featured: true,
    status: 'available' as const,
  },
  {
    name: 'designops.cloud',
    tld: '.cloud',
    length: 9,
    category: 'business' as const,
    keywords: ['designops', 'ops', 'cloud'],
    href: mailto('Offer: designops.cloud', 'Hello,\n\nI would like to make an offer on designops.cloud.\n\nThank you.'),
    featured: false,
    status: 'inquiry' as const,
  },
  {
    name: 'tokenlab.cloud',
    tld: '.cloud',
    length: 8,
    category: 'crypto' as const,
    keywords: ['tokens', 'design tokens', 'lab'],
    href: mailto('Offer: tokenlab.cloud', 'Hello,\n\nI would like to make an offer on tokenlab.cloud.\n\nThank you.'),
    featured: false,
    status: 'inquiry' as const,
  },
  {
    name: 'figstack.cloud',
    tld: '.cloud',
    length: 7,
    category: 'brandable' as const,
    keywords: ['figma', 'stack', 'design'],
    href: mailto('Offer: figstack.cloud', 'Hello,\n\nI would like to make an offer on figstack.cloud.\n\nThank you.'),
    featured: false,
    status: 'inquiry' as const,
  },
  {
    name: 'bayarea.design',
    tld: '.design',
    length: 7,
    category: 'geo' as const,
    keywords: ['bay area', 'geo', 'design'],
    href: mailto('Offer: bayarea.design', 'Hello,\n\nI would like to make an offer on bayarea.design.\n\nThank you.'),
    featured: false,
    status: 'inquiry' as const,
  },
  {
    name: 'brandkit.cloud',
    tld: '.cloud',
    length: 8,
    category: 'business' as const,
    keywords: ['brand', 'kit', 'assets'],
    href: mailto('Offer: brandkit.cloud', 'Hello,\n\nI would like to make an offer on brandkit.cloud.\n\nThank you.'),
    featured: false,
    status: 'inquiry' as const,
  },
] as const;

export const USE_CASES = [
  {
    title: 'Design-systems platform',
    body:
      'A cloud home for tokens, components, and documentation, with a name that immediately signals the product category.',
  },
  {
    title: 'Creative tooling',
    body:
      'A category-defining address for tools that connect design authorship with production code and cloud delivery.',
  },
  {
    title: 'Brand and product teams',
    body:
      'A clear, professional listing with a documented transfer through an escrow provider chosen by buyer and seller.',
  },
] as const;

export const FAQ = [
  {
    question: 'Is desigrs.cloud available for immediate purchase?',
    answer:
      'Yes. desigrs.cloud is available for acquisition on an offer-only basis. Serious offers considered — send your offer by email to start an escrow-ready transfer.',
  },
  {
    question: 'How does the transfer work?',
    answer:
      'The domain-only sale is completed through an escrow provider chosen by buyer and seller. Funds are protected until the domain is successfully pushed to your registrar account.',
  },
  {
    question: 'What TLDs and categories do you specialize in?',
    answer:
      'This listing focuses on premium .cloud and design-adjacent brandable names for platforms, design ops, and AI creative infrastructure. Browse the portfolio for related inventory.',
  },
  {
    question: 'Can I get details or comparable sales?',
    answer:
      'Yes. Contact us by email for comps, category rationale, and transfer logistics. Our blog also covers domain valuation frameworks for premium brandables.',
  },
] as const;
