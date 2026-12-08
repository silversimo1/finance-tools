import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { CALCULATOR_MAP } from './src/data/calculatorsMeta.ts';
import { injectSeoWithStatus } from './src/lib/seoInject.ts';
import { buildRobotsTxt, buildSitemapXml, CALCULATOR_PATH_BY_ID } from './src/lib/sitemap.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type RenderPageFn = (urlPath: string, baseUrl: string) => { appHtml: string };

function getBaseUrl(req: express.Request): string {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/+$/, '');
  }
  const forwardedHost = req.headers['x-forwarded-host'];
  if (forwardedHost) {
    const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    return `${proto}://${Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost}`;
  }
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = req.protocol || 'http';
  const host = req.headers.host || 'localhost:3000';
  return `${proto}://${host}`;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === 'production';

  // Special route for /robots.txt BEFORE serving HTML pages
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res
      .status(200)
      .set({
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      })
      .send(buildRobotsTxt(baseUrl));
  });

  // Special route for /sitemap.xml BEFORE serving HTML pages
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const sitemap = buildSitemapXml(baseUrl);
    res
      .status(200)
      .set({
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      })
      .send(sitemap);
  });

  // Prevent 404 console errors when browsers request /favicon.ico
  app.get('/favicon.ico', (_req, res) => {
    const svgPath = path.resolve(__dirname, isProd ? 'dist/favicon.svg' : 'public/favicon.svg');
    if (fs.existsSync(svgPath)) {
      res.status(200).set({ 'Content-Type': 'image/svg+xml' }).sendFile(svgPath);
      return;
    }
    res.status(204).end();
  });

  // 301 redirect legacy /calculators/:slug, /tools/:calculator, and /roi-calculator URLs to standalone SEO routes
  const redirects: Record<string, string> = {
    '/tools/compound-interest': '/compound-interest-calculator',
    '/tools/retirement': '/retirement-calculator',
    '/tools/fire': '/fire-calculator',
    '/tools/mortgage': '/mortgage-calculator',
    '/tools/loan': '/loan-calculator',
    '/tools/roi': '/investment-growth-calculator',
  };

  app.use((req, res, next) => {
    const cleanPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
    const queryIndex = req.originalUrl.indexOf('?');
    const queryString = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';

    if (redirects[cleanPath]) {
      return res.redirect(301, `${redirects[cleanPath]}${queryString}`);
    }

    if (cleanPath === '/roi-calculator') {
      return res.redirect(301, `${CALCULATOR_PATH_BY_ID.roi}${queryString}`);
    }

    if (cleanPath.startsWith('/calculators/')) {
      const slug = cleanPath.replace('/calculators/', '');
      const calc = Object.values(CALCULATOR_MAP).find((c) => c.slug === slug);
      if (calc) {
        const canonicalPath = CALCULATOR_PATH_BY_ID[calc.id];
        return res.redirect(301, `${canonicalPath}${queryString}`);
      }
    }

    next();
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const baseUrl = getBaseUrl(req);
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const { renderPage } = (await vite.ssrLoadModule('/src/entry-server.tsx')) as {
          renderPage: RenderPageFn;
        };
        const { appHtml } = renderPage(url, baseUrl);
        const reqPath = url.split('?')[0] || '/';
        const { html: finalHtml, seo } = injectSeoWithStatus(template, reqPath, baseUrl, appHtml);
        res.status(seo.status).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(finalHtml);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    const templateHtml = fs.readFileSync(path.join(distPath, 'index.html'), 'utf-8');
    const ssrEntryPath = path.resolve(__dirname, 'dist-ssr', 'entry-server.js');
    const { renderPage } = fs.existsSync(ssrEntryPath)
      ? ((await import(pathToFileURL(ssrEntryPath).href)) as { renderPage: RenderPageFn })
      : ((await import('./src/entry-server.tsx')) as { renderPage: RenderPageFn });

    app.use(express.static(distPath, { index: false }));

    app.use('*', (req, res, next) => {
      try {
        const reqPath = req.originalUrl.split('?')[0] || '/';
        const baseUrl = getBaseUrl(req);
        const { appHtml } = renderPage(req.originalUrl, baseUrl);
        const { html: finalHtml, seo } = injectSeoWithStatus(templateHtml, reqPath, baseUrl, appHtml);
        res.status(seo.status).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(finalHtml);
      } catch (e) {
        next(e);
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Finance.Tools server running on http://0.0.0.0:${port}`);
  });
}

startServer();
