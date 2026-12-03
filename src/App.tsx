import React, { Suspense, lazy } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from './components/Layout';
import { CATEGORY_MAP } from './data/categories';
import { RouterProvider, useRouter } from './lib/router';
import { CALCULATOR_ALIAS_PATHS } from './lib/sitemap';
import type { CategorySlug } from './types/finance';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const CalculatorPage = lazy(() =>
  import('./pages/CalculatorPage').then((m) => ({ default: m.CalculatorPage }))
);
const CategoryPage = lazy(() =>
  import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage }))
);
const BlogIndexPage = lazy(() =>
  import('./pages/BlogPages').then((m) => ({ default: m.BlogIndexPage }))
);
const BlogArticlePage = lazy(() =>
  import('./pages/BlogPages').then((m) => ({ default: m.BlogArticlePage }))
);
const PartnersPage = lazy(() =>
  import('./pages/PartnersPage').then((m) => ({ default: m.PartnersPage }))
);
const SeoLandingPageView = lazy(() =>
  import('./pages/SeoLandingPageView').then((m) => ({ default: m.SeoLandingPageView }))
);
const ToolsDirectoryPage = lazy(() =>
  import('./pages/ToolsDirectoryPage').then((m) => ({ default: m.ToolsDirectoryPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="h-8 w-64 rounded-lg bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
      <div className="mt-4 h-4 w-96 max-w-full rounded bg-slate-200/60 dark:bg-slate-800/60 animate-pulse" />
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="h-44 rounded-xl bg-slate-200/60 dark:bg-slate-800/60 animate-pulse" />
        <div className="h-44 rounded-xl bg-slate-200/60 dark:bg-slate-800/60 animate-pulse" />
        <div className="h-44 rounded-xl bg-slate-200/60 dark:bg-slate-800/60 animate-pulse" />
      </div>
    </div>
  );
}

function PageView() {
  const { pathname } = useRouter();
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (clean === '/') {
    return <HomePage />;
  }

  if (CALCULATOR_ALIAS_PATHS[clean]) {
    return <CalculatorPage slug={CALCULATOR_ALIAS_PATHS[clean]} />;
  }

  if (clean === '/roi-calculator') {
    return <CalculatorPage slug="roi" />;
  }

  const possibleCat = clean.slice(1) as CategorySlug;
  if (CATEGORY_MAP[possibleCat]) {
    return <CategoryPage slug={possibleCat} />;
  }

  if (clean.startsWith('/calculators/')) {
    const slug = clean.replace('/calculators/', '');
    return <CalculatorPage slug={slug} />;
  }

  if (clean === '/tools') {
    return <ToolsDirectoryPage />;
  }

  if (clean.startsWith('/tools/')) {
    const slug = clean.replace('/tools/', '');
    return <SeoLandingPageView slug={slug} />;
  }

  if (clean === '/blog') {
    return <BlogIndexPage />;
  }

  if (clean.startsWith('/blog/')) {
    const slug = clean.replace('/blog/', '');
    return <BlogArticlePage slug={slug} />;
  }

  if (clean === '/partners') {
    return <PartnersPage />;
  }

  return <NotFoundPage />;
}

export default function App() {
  return (
    <HelmetProvider>
      <RouterProvider>
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <PageView />
          </Suspense>
        </Layout>
      </RouterProvider>
    </HelmetProvider>
  );
}
