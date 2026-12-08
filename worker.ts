import { CALCULATOR_MAP } from './src/data/calculatorsMeta';
import { renderPage } from './src/entry-server';
import { injectSeoWithStatus } from './src/lib/seoInject';
import { buildRobotsTxt, buildSitemapXml, CALCULATOR_PATH_BY_ID } from './src/lib/sitemap';

interface WorkerEnv {
  ASSETS?: {
    fetch: (request: Request) => Promise<Response>;
  };
  SITE_URL?: string;
}

const STATIC_ASSET_EXTENSIONS = [
  '.js',
  '.mjs',
  '.css',
  '.jpg',
  '.jpeg',
  '.png',
  '.gif',
  '.webp',
  '.avif',
  '.svg',
  '.ico',
  '.woff',
  '.woff2',
  '.ttf',
  '.eot',
  '.json',
  '.map',
  '.webmanifest',
];

function isStaticAssetRequest(pathname: string): boolean {
  if (pathname.startsWith('/assets/') || pathname.startsWith('/src/assets/')) {
    return true;
  }
  const lower = pathname.toLowerCase();
  return STATIC_ASSET_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const baseUrl = (
      env.SITE_URL ||
      url.origin ||
      'https://finance-tools.sinisa-mitrovic7.workers.dev'
    ).replace(/\/+$/, '');

    // 1. Dynamic XML Sitemap
    if (url.pathname === '/sitemap.xml') {
      const sitemap = buildSitemapXml(baseUrl);
      return new Response(sitemap, {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    // 2. Dynamic Robots.txt
    if (url.pathname === '/robots.txt') {
      const robots = buildRobotsTxt(baseUrl);
      return new Response(robots, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    // 3. 301 redirect legacy /calculators/:slug and /roi-calculator URLs to standalone SEO routes
    const cleanPath = url.pathname === '/' ? '/' : url.pathname.replace(/\/+$/, '');
    const redirects: Record<string, string> = {
      '/tools/compound-interest': '/compound-interest-calculator',
      '/tools/retirement': '/retirement-calculator',
      '/tools/fire': '/fire-calculator',
      '/tools/mortgage': '/mortgage-calculator',
      '/tools/loan': '/loan-calculator',
      '/tools/roi': '/investment-growth-calculator',
    };

    if (redirects[cleanPath]) {
      return Response.redirect(
        `${url.origin}${redirects[cleanPath]}${url.search}`,
        301
      );
    }

    if (cleanPath === '/roi-calculator') {
      return Response.redirect(`${url.origin}${CALCULATOR_PATH_BY_ID.roi}${url.search}`, 301);
    }
    if (cleanPath.startsWith('/calculators/')) {
      const slug = cleanPath.replace('/calculators/', '');
      const calc = Object.values(CALCULATOR_MAP).find((c) => c.slug === slug);
      if (calc) {
        const canonicalPath = CALCULATOR_PATH_BY_ID[calc.id];
        return Response.redirect(`${url.origin}${canonicalPath}${url.search}`, 301);
      }
    }

    if (!env.ASSETS) {
      return new Response('ASSETS binding is not configured.', { status: 500 });
    }

    // 4. Serve favicon.svg when browsers request /favicon.ico to prevent 404 console errors
    if (url.pathname === '/favicon.ico') {
      const svgReq = new Request(new URL('/favicon.svg', url.origin).toString(), {
        method: 'GET',
      });
      const svgRes = await env.ASSETS.fetch(svgReq);
      if (svgRes.ok) {
        return new Response(svgRes.body, {
          status: 200,
          headers: {
            'Content-Type': 'image/svg+xml',
            'Cache-Control': 'public, max-age=86400',
          },
        });
      }
    }

    // 5. Static assets (JS, CSS, images, fonts, etc.) pass straight through
    if (isStaticAssetRequest(url.pathname)) {
      return env.ASSETS.fetch(request);
    }

    // 6. HTML page requests: read dist/index.html, render React SSR HTML, inject per-route SEO metadata, and return accurate HTTP status (200 or 404)
    const indexRequest = new Request(new URL('/index.html', url.origin).toString(), {
      method: 'GET',
    });
    const indexResponse = await env.ASSETS.fetch(indexRequest);
    if (!indexResponse.ok) {
      return indexResponse;
    }

    const templateHtml = await indexResponse.text();
    const { appHtml } = renderPage(`${url.pathname}${url.search}`, baseUrl);
    const { html: modifiedHtml, seo } = injectSeoWithStatus(
      templateHtml,
      url.pathname,
      baseUrl,
      appHtml
    );

    return new Response(modifiedHtml, {
      status: seo.status,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': seo.status === 200 ? 'public, max-age=0, must-revalidate' : 'no-store',
      },
    });
  },
};
