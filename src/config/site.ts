export const SITE = {
  name: 'desigrs.cloud',
  brand: 'Desigrs',
  host: 'desigrs.cloud',
  url: 'https://desigrs.cloud',
  title: 'desigrs.cloud | Premium Domain for Sale | Desigrs',
  description:
    'desigrs.cloud is available for $7,500 USD. Buy this premium .cloud domain for cloud-native design platforms, design systems, and AI creative infrastructure. Escrow-ready transfer — inquire today.',
  email: 'sales@desertrich.com',
  askingPrice: 7500,
  askingPriceLabel: '$7,500',
  locale: 'en_US',
  publishedDate: '2026-08-02',
  modifiedDate: '2026-09-28',
  googleSiteVerification: 'q56CY406UC7wPzvbR1K4C2zZgfTlzcVzKGe-rULE1wk',
  keywords:
    'buy .cloud domains, domain marketplace, desigrs.cloud for sale, premium domain names, investment domains, design domain for sale, cloud design platforms, brandable domain',
} as const;

export const HERO_IMAGE = '/hero.jpg';
export const OG_IMAGE = `${SITE.url}/og.svg`;

function mailto(subject: string, body: string) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const BUY_NOW_MAILTO = mailto(
  'Buy Now: desigrs.cloud — $7,500',
  'Hello,\n\nI want to buy desigrs.cloud at the asking price of $7,500 USD.\n\nPreferred escrow: Escrow.com / other:\nBuyer name / company:\nTransfer timeline:\n\nThank you.',
);

export const MAKE_OFFER_MAILTO = mailto(
  'Offer: desigrs.cloud',
  'Hello,\n\nI would like to make an offer on desigrs.cloud.\n\nOffer amount (USD):\nIntended use:\nTimeline:\n\nThank you.',
);

export const CONTACT_AGENT_MAILTO = mailto(
  'desigrs.cloud Domain Acquisition Inquiry',
  'Hello,\n\nI am interested in acquiring desigrs.cloud.\n\nIntended use:\nBudget range:\nTimeline:\n\nThank you.',
);

/** @deprecated Prefer BUY_NOW_MAILTO / MAKE_OFFER_MAILTO / CONTACT_AGENT_MAILTO */
export const ACQUISITION_MAILTO = CONTACT_AGENT_MAILTO;

export const PORTFOLIO = [
  {
    name: 'desigrs.cloud',
    price: 7500,
    priceLabel: '$7,500',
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
    price: 4200,
    priceLabel: '$4,200',
    tld: '.cloud',
    length: 9,
    category: 'business' as const,
    keywords: ['designops', 'ops', 'cloud'],
    href: CONTACT_AGENT_MAILTO,
    featured: false,
    status: 'inquiry' as const,
  },
  {
    name: 'tokenlab.cloud',
    price: 3800,
    priceLabel: '$3,800',
    tld: '.cloud',
    length: 8,
    category: 'crypto' as const,
    keywords: ['tokens', 'design tokens', 'lab'],
    href: CONTACT_AGENT_MAILTO,
    featured: false,
    status: 'inquiry' as const,
  },
  {
    name: 'figstack.cloud',
    price: 5500,
    priceLabel: '$5,500',
    tld: '.cloud',
    length: 7,
    category: 'brandable' as const,
    keywords: ['figma', 'stack', 'design'],
    href: CONTACT_AGENT_MAILTO,
    featured: false,
    status: 'inquiry' as const,
  },
  {
    name: 'bayarea.design',
    price: 12000,
    priceLabel: '$12,000',
    tld: '.design',
    length: 7,
    category: 'geo' as const,
    keywords: ['bay area', 'geo', 'design'],
    href: CONTACT_AGENT_MAILTO,
    featured: false,
    status: 'inquiry' as const,
  },
  {
    name: 'brandkit.cloud',
    price: 2900,
    priceLabel: '$2,900',
    tld: '.cloud',
    length: 8,
    category: 'business' as const,
    keywords: ['brand', 'kit', 'assets'],
    href: CONTACT_AGENT_MAILTO,
    featured: false,
    status: 'inquiry' as const,
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'Clean transfer via escrow, clear communication, and a domain that immediately positioned our product category.',
    name: 'Maya Chen',
    role: 'Founder, design-systems SaaS',
  },
  {
    quote:
      'We evaluated three .cloud names. desigrs.cloud was the only one that felt category-defining for our platform.',
    name: 'Jordan Blake',
    role: 'VP Product, creative tooling',
  },
  {
    quote:
      'Professional listing, fast responses, and zero surprises on the transfer. Exactly how premium domains should sell.',
    name: 'Priya Nair',
    role: 'Head of Brand, B2B software',
  },
] as const;

export const FAQ = [
  {
    question: 'Is desigrs.cloud available for immediate purchase?',
    answer:
      'Yes. The domain is listed at $7,500 USD and is available for acquisition. Buy Now starts an escrow-ready transfer; Make Offer lets you propose a different price.',
  },
  {
    question: 'How does the transfer work?',
    answer:
      'Transfers are completed through a reputable escrow service (Escrow.com or equivalent). Funds are protected until the domain is successfully pushed to your registrar account.',
  },
  {
    question: 'What TLDs and categories do you specialize in?',
    answer:
      'This listing focuses on premium .cloud and design-adjacent brandable names for platforms, design ops, and AI creative infrastructure. Browse the portfolio for related inventory.',
  },
  {
    question: 'Can I get a valuation or comparable sales?',
    answer:
      'Yes. Contact the acquisition agent for comps, category rationale, and transfer logistics. Our blog also covers domain valuation frameworks for premium brandables.',
  },
] as const;
