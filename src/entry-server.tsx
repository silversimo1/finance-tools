import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { registerSyncPages } from './lib/routeRegistry';
import { resolveRouteSeo, type RouteSeoMetadata } from './lib/seo';
import { BlogArticlePage, BlogIndexPage } from './pages/BlogPages';
import { CalculatorPage } from './pages/CalculatorPage';
import { CategoryPage } from './pages/CategoryPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PartnersPage } from './pages/PartnersPage';
import { SeoLandingPageView } from './pages/SeoLandingPageView';
import { ToolsDirectoryPage } from './pages/ToolsDirectoryPage';

registerSyncPages({
  home: HomePage,
  calculator: CalculatorPage,
  category: CategoryPage,
  toolsDirectory: ToolsDirectoryPage,
  seoLanding: SeoLandingPageView,
  blogIndex: BlogIndexPage,
  blogArticle: BlogArticlePage,
  partners: PartnersPage,
  notFound: NotFoundPage,
});

export interface ServerRenderResult {
  appHtml: string;
  seo: RouteSeoMetadata;
}

export function renderPage(urlPath: string, baseUrl: string): ServerRenderResult {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const parsedUrl = new URL(urlPath || '/', cleanBase);
  const pathname = parsedUrl.pathname || '/';
  const search = parsedUrl.search || '';
  const seo = resolveRouteSeo(pathname, cleanBase);
  const helmetContext: Record<string, unknown> = {};

  const appHtml = renderToString(
    <App
      initialPathname={pathname}
      initialSearch={search}
      origin={cleanBase}
      helmetContext={helmetContext}
    />
  );

  return { appHtml, seo };
}
