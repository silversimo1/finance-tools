import { resolveRouteSeo, type RouteSeoMetadata } from './seo';

export function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export interface InjectedSeoResult {
  html: string;
  seo: RouteSeoMetadata;
}

export function injectSeoWithStatus(
  html: string,
  reqPath: string,
  baseUrl: string,
  appHtml = ''
): InjectedSeoResult {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const seo = resolveRouteSeo(reqPath, cleanBase);
  const canonicalUrl = `${cleanBase}${seo.canonicalPath}`;
  const safeTitle = escapeHtmlAttr(seo.title);
  const safeDesc = escapeHtmlAttr(seo.description);
  const safeCanonical = escapeHtmlAttr(canonicalUrl);
  const safeImage = escapeHtmlAttr(seo.imageUrl);
  const safeImageAlt = escapeHtmlAttr(seo.imageAlt);
  const safeRobots = escapeHtmlAttr(seo.robots);

  // Ensure exact <!DOCTYPE html> declaration at the top of every HTML page
  let out = html.trimStart();
  if (/^<!doctype\s+html>/i.test(out)) {
    out = out.replace(/^<!doctype\s+html>/i, '<!DOCTYPE html>');
  } else {
    out = `<!DOCTYPE html>\n${out}`;
  }

  // Strip static/placeholder SEO tags before injecting fresh route-specific tags
  out = out
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(/<meta\b[^>]*\bname=(["']?)description\1[^>]*\/?>/gi, '')
    .replace(/<meta\b[^>]*\bname=(["']?)robots\1[^>]*\/?>/gi, '')
    .replace(/<meta\b[^>]*\bproperty=(["']?)og:[^"'\s>]*\1[^>]*\/?>/gi, '')
    .replace(/<meta\b[^>]*\bproperty=(["']?)article:[^"'\s>]*\1[^>]*\/?>/gi, '')
    .replace(/<meta\b[^>]*\bname=(["']?)twitter:[^"'\s>]*\1[^>]*\/?>/gi, '')
    .replace(/<link\b[^>]*\brel=(["']?)canonical\1[^>]*\/?>/gi, '');

  const seoTags: string[] = [
    `<meta data-ft-seo="true" name="description" content="${safeDesc}" />`,
    `<meta data-ft-seo="true" name="robots" content="${safeRobots}" />`,
    `<link data-ft-seo="true" rel="canonical" href="${safeCanonical}" />`,
    `<meta data-ft-seo="true" property="og:title" content="${safeTitle}" />`,
    `<meta data-ft-seo="true" property="og:description" content="${safeDesc}" />`,
    `<meta data-ft-seo="true" property="og:type" content="${seo.ogType}" />`,
    `<meta data-ft-seo="true" property="og:site_name" content="Finance.Tools" />`,
    `<meta data-ft-seo="true" property="og:url" content="${safeCanonical}" />`,
    `<meta data-ft-seo="true" property="og:image" content="${safeImage}" />`,
    `<meta data-ft-seo="true" property="og:image:alt" content="${safeImageAlt}" />`,
    `<meta data-ft-seo="true" name="twitter:card" content="summary_large_image" />`,
    `<meta data-ft-seo="true" name="twitter:title" content="${safeTitle}" />`,
    `<meta data-ft-seo="true" name="twitter:description" content="${safeDesc}" />`,
    `<meta data-ft-seo="true" name="twitter:image" content="${safeImage}" />`,
  ];

  if (seo.authorName) {
    seoTags.push(
      `<meta data-ft-seo="true" property="article:author" content="${escapeHtmlAttr(seo.authorName)}" />`
    );
  }

  if (seo.section) {
    seoTags.push(
      `<meta data-ft-seo="true" property="article:section" content="${escapeHtmlAttr(seo.section)}" />`
    );
  }

  const cleanRoute = reqPath === '/' ? '/' : reqPath.replace(/\/+$/, '');
  if ((cleanRoute === '/' || (cleanRoute.startsWith('/blog/') && seo.status === 200)) && seo.imageUrl.endsWith('.jpg')) {
    const webpHero = seo.imageUrl.slice(0, -4) + '.webp';
    seoTags.push(
      `<link data-ft-seo="true" rel="preload" as="image" type="image/webp" href="${escapeHtmlAttr(webpHero)}" fetchpriority="high" />`
    );
  }

  for (const schema of seo.schemas) {
    seoTags.push(
      `<script type="application/ld+json" data-ft-schema="true">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
    );
  }

  const headExtras = seoTags.join('\n    ');

  if (out.includes('<!--SSR_HEAD_PLACEHOLDER-->')) {
    out = out.replace('<!--SSR_HEAD_PLACEHOLDER-->', headExtras);
  } else {
    out = out.replace(/<\/head>/i, `    ${headExtras}\n  </head>`);
  }

  if (out.includes('<!--SSR_OUTLET-->')) {
    out = out.replace('<!--SSR_OUTLET-->', appHtml);
  } else if (appHtml) {
    out = out.replace(/<div\s+id=(["'])root\1>\s*<\/div>/i, `<div id="root">${appHtml}</div>`);
  }

  return { html: out, seo };
}

export function injectSeoIntoHtml(
  html: string,
  reqPath: string,
  baseUrl: string,
  appHtml = ''
): string {
  return injectSeoWithStatus(html, reqPath, baseUrl, appHtml).html;
}
