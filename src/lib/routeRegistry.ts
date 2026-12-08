import type React from 'react';
import { CATEGORY_MAP } from '../data/categories';
import type { CategorySlug } from '../types/finance';
import { CALCULATOR_ALIAS_PATHS } from './sitemap';

export type RouteKey =
  | 'home'
  | 'calculator'
  | 'category'
  | 'toolsDirectory'
  | 'seoLanding'
  | 'blogIndex'
  | 'blogArticle'
  | 'partners'
  | 'notFound';

export interface RouteMatch {
  key: RouteKey;
  param?: string;
}

export function resolveRouteMatch(pathname: string): RouteMatch {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (clean === '/') {
    return { key: 'home' };
  }

  if (CALCULATOR_ALIAS_PATHS[clean]) {
    return { key: 'calculator', param: CALCULATOR_ALIAS_PATHS[clean] };
  }

  if (clean === '/roi-calculator') {
    return { key: 'calculator', param: 'roi' };
  }

  const possibleCat = clean.slice(1) as CategorySlug;
  if (CATEGORY_MAP[possibleCat]) {
    return { key: 'category', param: possibleCat };
  }

  if (clean.startsWith('/calculators/')) {
    return { key: 'calculator', param: clean.replace('/calculators/', '') };
  }

  if (clean === '/tools') {
    return { key: 'toolsDirectory' };
  }

  if (clean.startsWith('/tools/')) {
    return { key: 'seoLanding', param: clean.replace('/tools/', '') };
  }

  if (clean === '/blog') {
    return { key: 'blogIndex' };
  }

  if (clean.startsWith('/blog/')) {
    return { key: 'blogArticle', param: clean.replace('/blog/', '') };
  }

  if (clean === '/partners') {
    return { key: 'partners' };
  }

  return { key: 'notFound' };
}

type AnyPageComponent = React.ComponentType<any>;

const SYNC_PAGES: Partial<Record<RouteKey, AnyPageComponent>> = {};

export function registerSyncPages(pages: Partial<Record<RouteKey, AnyPageComponent>>): void {
  Object.assign(SYNC_PAGES, pages);
}

export function getSyncPage(key: RouteKey): AnyPageComponent | undefined {
  return SYNC_PAGES[key];
}

export async function preloadRouteModule(pathname: string): Promise<void> {
  const { key } = resolveRouteMatch(pathname);
  if (SYNC_PAGES[key]) return;

  switch (key) {
    case 'home': {
      const m = await import('../pages/HomePage');
      SYNC_PAGES.home = m.HomePage;
      break;
    }
    case 'calculator': {
      const m = await import('../pages/CalculatorPage');
      SYNC_PAGES.calculator = m.CalculatorPage;
      break;
    }
    case 'category': {
      const m = await import('../pages/CategoryPage');
      SYNC_PAGES.category = m.CategoryPage;
      break;
    }
    case 'toolsDirectory': {
      const m = await import('../pages/ToolsDirectoryPage');
      SYNC_PAGES.toolsDirectory = m.ToolsDirectoryPage;
      break;
    }
    case 'seoLanding': {
      const m = await import('../pages/SeoLandingPageView');
      SYNC_PAGES.seoLanding = m.SeoLandingPageView;
      break;
    }
    case 'blogIndex': {
      const m = await import('../pages/BlogPages');
      SYNC_PAGES.blogIndex = m.BlogIndexPage;
      break;
    }
    case 'blogArticle': {
      const m = await import('../pages/BlogPages');
      SYNC_PAGES.blogArticle = m.BlogArticlePage;
      break;
    }
    case 'partners': {
      const m = await import('../pages/PartnersPage');
      SYNC_PAGES.partners = m.PartnersPage;
      break;
    }
    case 'notFound': {
      const m = await import('../pages/NotFoundPage');
      SYNC_PAGES.notFound = m.NotFoundPage;
      break;
    }
  }
}
