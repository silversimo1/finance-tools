import { ARTICLE_MAP } from '../data/blogArticles';
import { CALCULATOR_MAP } from '../data/calculatorsMeta';
import { CATEGORY_MAP } from '../data/categories';
import { SEO_PAGE_MAP } from '../data/seoLandingPages';
import { CALCULATOR_ALIAS_PATHS, CALCULATOR_PATH_BY_ID } from './sitemap';
import type { CalculatorId, CategorySlug, FAQItem } from '../types/finance';

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  imageUrl: string;
  imageAlt: string;
  robots: string;
  status: number;
  authorName?: string;
  section?: string;
  schemas: Record<string, unknown>[];
}

const DEFAULT_OG_IMAGE_PATH = '/src/assets/images/hero_finance_editorial_1795619728955.jpg';
const DEFAULT_OG_IMAGE_ALT = 'Finance.Tools interactive financial calculator and wealth planning suite';

export const HOME_FAQS: FAQItem[] = [
  {
    question: 'Are all calculators on Finance.Tools free to use?',
    answer:
      'Yes. Every interactive financial calculator, amortization schedule, chart projection, and print report on Finance.Tools is completely free with no account wall.',
  },
  {
    question: 'How accurate are the FIRE, mortgage, and compound interest formulas?',
    answer:
      'All models use institutional compounding, amortization, and real inflation-adjusted formulas. Calculations run instantaneously in your browser and update with every slider or input change.',
  },
  {
    question: 'Can I save or share my customized calculator projection?',
    answer:
      'Yes. Click the Share Results button inside any calculator to copy a unique URL encoding your exact numbers, or click Print Results for a clean ad-free report.',
  },
  {
    question: 'How does Finance.Tools make money?',
    answer:
      'Finance.Tools is supported by clearly labeled AdSense display placements and affiliate partnerships with vetted financial institutions when users choose to open an account.',
  },
];

function buildWebsiteSchema(baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Finance.Tools',
    url: baseUrl,
    description:
      'Free online financial calculators for compound interest, retirement planning, loans, mortgages, FIRE, and investment growth.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/tools?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

function buildBreadcrumbSchema(baseUrl: string, crumbs: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: c.name,
      item: `${baseUrl}${c.path}`,
    })),
  };
}

function buildFaqSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

function buildCalculatorSchema(baseUrl: string, name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'CreativeWork'],
    name,
    url: `${baseUrl}${path}`,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    description,
    creator: {
      '@type': 'Organization',
      name: 'Finance.Tools',
      url: baseUrl,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

function resolveCalculatorSeo(calcId: CalculatorId, baseUrl: string): RouteSeoMetadata {
  const calc = CALCULATOR_MAP[calcId];
  const cat = CATEGORY_MAP[calc.category];
  const canonicalPath = CALCULATOR_PATH_BY_ID[calc.id];

  return {
    title: calc.metaTitle,
    description: calc.metaDescription,
    canonicalPath,
    ogType: 'website',
    imageUrl: `${baseUrl}${DEFAULT_OG_IMAGE_PATH}`,
    imageAlt: `${calc.name} interactive chart and projection tools on Finance.Tools`,
    robots: 'index, follow',
    status: 200,
    schemas: [
      buildWebsiteSchema(baseUrl),
      buildCalculatorSchema(baseUrl, calc.name, calc.metaDescription, canonicalPath),
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', path: '/' },
        { name: cat.shortName, path: `/${cat.slug}` },
        { name: calc.name, path: canonicalPath },
      ]),
      buildFaqSchema(calc.faqs),
    ],
  };
}

export function resolveRouteSeo(pathname: string, baseUrl = 'https://finance.tools'): RouteSeoMetadata {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const defaultImage = `${cleanBase}${DEFAULT_OG_IMAGE_PATH}`;

  // Homepage
  if (cleanPath === '/') {
    return {
      title: 'Finance.Tools | Free Financial Calculators & Wealth Planning',
      description:
        'Calculate compound interest, FIRE timelines, retirement savings, mortgage payments, loans, and investment growth with interactive charts and guides.',
      canonicalPath: '/',
      ogType: 'website',
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      robots: 'index, follow',
      status: 200,
      schemas: [
        buildWebsiteSchema(cleanBase),
        buildCalculatorSchema(
          cleanBase,
          'Finance.Tools',
          'Precision financial calculator suite for compound interest, FIRE, retirement, mortgages, loans, and investment growth.',
          '/'
        ),
        buildBreadcrumbSchema(cleanBase, [{ name: 'Home', path: '/' }]),
        buildFaqSchema(HOME_FAQS),
      ],
    };
  }

  // Category pages
  const catSlug = cleanPath.slice(1) as CategorySlug;
  if (CATEGORY_MAP[catSlug]) {
    const cat = CATEGORY_MAP[catSlug];
    return {
      title: cat.metaTitle,
      description: cat.metaDescription,
      canonicalPath: `/${cat.slug}`,
      ogType: 'website',
      imageUrl: defaultImage,
      imageAlt: `${cat.name} calculators and guides on Finance.Tools`,
      robots: 'index, follow',
      status: 200,
      schemas: [
        buildWebsiteSchema(cleanBase),
        buildBreadcrumbSchema(cleanBase, [
          { name: 'Home', path: '/' },
          { name: cat.shortName, path: `/${cat.slug}` },
        ]),
        buildCalculatorSchema(cleanBase, `Finance.Tools ${cat.name}`, cat.metaDescription, `/${cat.slug}`),
      ],
    };
  }

  // Standalone SEO calculator pages (e.g. /compound-interest-calculator, /investment-growth-calculator)
  const standaloneCalcId =
    CALCULATOR_ALIAS_PATHS[cleanPath] ?? (cleanPath === '/roi-calculator' ? 'roi' : undefined);
  if (standaloneCalcId && CALCULATOR_MAP[standaloneCalcId]) {
    return resolveCalculatorSeo(standaloneCalcId, cleanBase);
  }

  // Legacy /calculators/:slug routes (canonicalize to standalone SEO path)
  if (cleanPath.startsWith('/calculators/')) {
    const slug = cleanPath.replace('/calculators/', '');
    const calc = Object.values(CALCULATOR_MAP).find((c) => c.slug === slug);
    if (calc) {
      return {
        ...resolveCalculatorSeo(calc.id, cleanBase),
        canonicalPath: CALCULATOR_PATH_BY_ID[calc.id],
      };
    }
  }

  // 100 Long-Tail SEO Landing Pages: /tools/:slug
  if (cleanPath.startsWith('/tools/')) {
    const slug = cleanPath.replace('/tools/', '');
    const page = SEO_PAGE_MAP[slug];
    if (page) {
      const cat = CATEGORY_MAP[page.category];
      const calc = CALCULATOR_MAP[page.calculatorId];
      const calcPath = CALCULATOR_PATH_BY_ID[calc.id];
      return {
        title: page.metaTitle,
        description: page.metaDescription,
        canonicalPath: `/tools/${page.slug}`,
        ogType: 'website',
        imageUrl: defaultImage,
        imageAlt: `${page.title} interactive projection tool on Finance.Tools`,
        robots: 'index, follow',
        status: 200,
        schemas: [
          buildWebsiteSchema(cleanBase),
          buildCalculatorSchema(cleanBase, page.title, page.metaDescription, `/tools/${page.slug}`),
          buildBreadcrumbSchema(cleanBase, [
            { name: 'Home', path: '/' },
            { name: cat.shortName, path: `/${cat.slug}` },
            { name: calc.shortName, path: calcPath },
            { name: page.title, path: `/tools/${page.slug}` },
          ]),
          buildFaqSchema(page.faqs),
        ],
      };
    }
  }

  // All 100 Tools Directory
  if (cleanPath === '/tools') {
    return {
      title: 'All 100 Financial Calculators & Scenarios | Finance.Tools',
      description:
        'Browse 100 specialized calculators for compound interest, FIRE by age, inflation-adjusted retirement, mortgages, loans, and ROI.',
      canonicalPath: '/tools',
      ogType: 'website',
      imageUrl: defaultImage,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      robots: 'index, follow',
      status: 200,
      schemas: [
        buildWebsiteSchema(cleanBase),
        buildBreadcrumbSchema(cleanBase, [
          { name: 'Home', path: '/' },
          { name: 'All Tools', path: '/tools' },
        ]),
      ],
    };
  }

  // Blog index
  if (cleanPath === '/blog') {
    return {
      title: 'Personal Finance Guides & Wealth Research | Finance.Tools',
      description:
        'Read in-depth guides on compound interest, the FIRE movement, retirement readiness, renting vs buying a home, and investing mistakes.',
      canonicalPath: '/blog',
      ogType: 'website',
      imageUrl: defaultImage,
      imageAlt: 'Personal finance research guides and wealth math articles on Finance.Tools',
      robots: 'index, follow',
      status: 200,
      schemas: [
        buildWebsiteSchema(cleanBase),
        buildBreadcrumbSchema(cleanBase, [
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/blog' },
        ]),
      ],
    };
  }

  // Blog article detail
  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    const art = ARTICLE_MAP[slug];
    if (art) {
      const cat = CATEGORY_MAP[art.category];
      const articleUrl = `${cleanBase}/blog/${art.slug}`;
      const absoluteImage = `${cleanBase}${art.imageUrl}`;
      return {
        title: art.metaTitle,
        description: art.metaDescription,
        canonicalPath: `/blog/${art.slug}`,
        ogType: 'article',
        imageUrl: absoluteImage,
        imageAlt: art.imageAlt,
        robots: 'index, follow',
        status: 200,
        authorName: art.authorName,
        section: cat.name,
        schemas: [
          buildWebsiteSchema(cleanBase),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: art.title,
            description: art.metaDescription,
            image: absoluteImage,
            datePublished: '2026-11-01',
            dateModified: '2026-11-29',
            author: { '@type': 'Person', name: art.authorName },
            publisher: { '@type': 'Organization', name: 'Finance.Tools' },
            mainEntityOfPage: articleUrl,
          },
          buildBreadcrumbSchema(cleanBase, [
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/blog' },
            { name: art.title, path: `/blog/${art.slug}` },
          ]),
          buildFaqSchema(art.faqs),
        ],
      };
    }
  }

  // Partners / Affiliate Directory
  if (cleanPath === '/partners') {
    return {
      title: 'Compare Brokers, Savings & Mortgage Lenders | Finance.Tools',
      description:
        'Independent comparison of top investment brokers, high-yield savings accounts, mortgage providers, and IRA platforms.',
      canonicalPath: '/partners',
      ogType: 'website',
      imageUrl: defaultImage,
      imageAlt: 'Comparison of vetted investment brokers, savings accounts, and mortgage lenders',
      robots: 'index, follow',
      status: 200,
      schemas: [
        buildWebsiteSchema(cleanBase),
        buildBreadcrumbSchema(cleanBase, [
          { name: 'Home', path: '/' },
          { name: 'Partners', path: '/partners' },
        ]),
      ],
    };
  }

  // 404 Not Found fallback
  return {
    title: 'Page Not Found (404) | Finance.Tools',
    description:
      'The requested financial calculator or guide could not be found. Browse Finance.Tools for free compound interest, FIRE, mortgage, and retirement tools.',
    canonicalPath: cleanPath,
    ogType: 'website',
    imageUrl: defaultImage,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
    robots: 'noindex, nofollow',
    status: 404,
    schemas: [buildWebsiteSchema(cleanBase)],
  };
}
