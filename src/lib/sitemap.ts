import { BLOG_ARTICLES } from '../data/blogArticles.ts';
import { CATEGORIES } from '../data/categories.ts';
import { SEO_LANDING_PAGES } from '../data/seoLandingPages.ts';
import type { CalculatorId } from '../types/finance.ts';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export const CALCULATOR_ALIAS_PATHS: Record<string, CalculatorId> = {
  '/compound-interest-calculator': 'compound-interest',
  '/retirement-calculator': 'retirement',
  '/loan-calculator': 'loan',
  '/mortgage-calculator': 'mortgage',
  '/fire-calculator': 'fire',
  '/investment-growth-calculator': 'roi',
};

export const CALCULATOR_PATH_BY_ID: Record<CalculatorId, string> = {
  'compound-interest': '/compound-interest-calculator',
  retirement: '/retirement-calculator',
  loan: '/loan-calculator',
  mortgage: '/mortgage-calculator',
  fire: '/fire-calculator',
  roi: '/investment-growth-calculator',
};

export function buildSitemapXml(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    {
      loc: `${cleanBase}/`,
      priority: '1.0',
      changefreq: 'weekly',
    },
    ...Object.keys(CALCULATOR_ALIAS_PATHS).map((calcPath) => ({
      loc: `${cleanBase}${calcPath}`,
      priority: '0.95',
      changefreq: 'weekly',
    })),
    {
      loc: `${cleanBase}/tools`,
      priority: '0.9',
      changefreq: 'weekly',
    },
    {
      loc: `${cleanBase}/blog`,
      priority: '0.85',
      changefreq: 'weekly',
    },
    {
      loc: `${cleanBase}/partners`,
      priority: '0.7',
      changefreq: 'monthly',
    },
    ...CATEGORIES.map((category) => ({
      loc: `${cleanBase}/${category.slug}`,
      priority: '0.9',
      changefreq: 'weekly',
    })),
    ...BLOG_ARTICLES.map((article) => ({
      loc: `${cleanBase}/blog/${article.slug}`,
      priority: '0.85',
      changefreq: 'monthly',
    })),
    ...SEO_LANDING_PAGES.map((page) => ({
      loc: `${cleanBase}/tools/${page.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
  ];

  const uniqueUrls = Array.from(
    new Map(urls.map((u) => [u.loc, u])).values()
  );

  const urlsXml = uniqueUrls
    .map(
      (url) => `  <url>
    <loc>${escapeXml(url.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;
}

export function buildRobotsTxt(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');

  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${cleanBase}/sitemap.xml`,
  ].join('\n');
}
