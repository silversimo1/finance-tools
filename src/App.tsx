import React, { Suspense, lazy } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from './components/Layout';
import { getSyncPage, resolveRouteMatch } from './lib/routeRegistry';
import { RouterProvider, useRouter } from './lib/router';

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
  const match = resolveRouteMatch(pathname);
  const SyncPage = getSyncPage(match.key);

  if (SyncPage) {
    return match.param !== undefined ? <SyncPage slug={match.param} /> : <SyncPage />;
  }

  let lazyNode: React.ReactNode;
  switch (match.key) {
    case 'home':
      lazyNode = <HomePage />;
      break;
    case 'calculator':
      lazyNode = <CalculatorPage slug={match.param ?? ''} />;
      break;
    case 'category':
      lazyNode = <CategoryPage slug={match.param as never} />;
      break;
    case 'toolsDirectory':
      lazyNode = <ToolsDirectoryPage />;
      break;
    case 'seoLanding':
      lazyNode = <SeoLandingPageView slug={match.param ?? ''} />;
      break;
    case 'blogIndex':
      lazyNode = <BlogIndexPage />;
      break;
    case 'blogArticle':
      lazyNode = <BlogArticlePage slug={match.param ?? ''} />;
      break;
    case 'partners':
      lazyNode = <PartnersPage />;
      break;
    case 'notFound':
    default:
      lazyNode = <NotFoundPage />;
      break;
  }

  return <Suspense fallback={<RouteFallback />}>{lazyNode}</Suspense>;
}

export interface AppProps {
  initialPathname?: string;
  initialSearch?: string;
  origin?: string;
  helmetContext?: Record<string, unknown>;
}

export default function App({
  initialPathname,
  initialSearch,
  origin,
  helmetContext,
}: AppProps) {
  return (
    <HelmetProvider context={helmetContext}>
      <RouterProvider
        initialPathname={initialPathname}
        initialSearch={initialSearch}
        origin={origin}
      >
        <Layout>
          <PageView />
        </Layout>
      </RouterProvider>
    </HelmetProvider>
  );
}
