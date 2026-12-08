import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  search: string;
  origin: string;
  navigate: (to: string) => void;
}

const DEFAULT_ORIGIN = 'https://finance-tools.sinisa-mitrovic7.workers.dev';

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  origin: DEFAULT_ORIGIN,
  navigate: () => {},
});

interface RouterProviderProps {
  children: React.ReactNode;
  initialPathname?: string;
  initialSearch?: string;
  origin?: string;
}

export function RouterProvider({
  children,
  initialPathname = '/',
  initialSearch = '',
  origin,
}: RouterProviderProps) {
  const [locationState, setLocationState] = useState(() => ({
    pathname:
      typeof window !== 'undefined'
        ? window.location.pathname || '/'
        : initialPathname || '/',
    search:
      typeof window !== 'undefined'
        ? window.location.search || ''
        : initialSearch || '',
  }));

  const resolvedOrigin =
    origin ?? (typeof window !== 'undefined' ? window.location.origin : DEFAULT_ORIGIN);

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: window.location.pathname || '/',
        search: window.location.search || '',
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname || '/';
    const nextSearch = url.search || '';
    if (nextPath === window.location.pathname && nextSearch === window.location.search && url.hash) {
      const target = document.getElementById(url.hash.slice(1));
      target?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', `${nextPath}${nextSearch}${url.hash}`);
    setLocationState({ pathname: nextPath, search: nextSearch });
    if (url.hash) {
      setTimeout(() => {
        document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ ...locationState, origin: resolvedOrigin, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export function Link({ href, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank' ||
      href.startsWith('http') ||
      href.startsWith('mailto:') ||
      href.startsWith('#')
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
