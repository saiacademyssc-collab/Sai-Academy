import { useCallback, useEffect, useState } from 'react';

export type PageRoute = 'home' | 'courses';

export interface RouteState {
  page: PageRoute;
  domainSlug: string;
  sectionAnchor: string | null;
}

function parseHash(rawHash: string): RouteState {
  const hash = rawHash.replace(/^#/, '');

  if (hash.startsWith('/courses')) {
    const qIndex = hash.indexOf('?');
    let domainSlug = 'all';
    if (qIndex !== -1) {
      const params = new URLSearchParams(hash.slice(qIndex + 1));
      domainSlug = params.get('domain') || 'all';
    }
    return { page: 'courses', domainSlug, sectionAnchor: null };
  }

  if (hash && !hash.startsWith('/')) {
    return { page: 'home', domainSlug: 'all', sectionAnchor: hash };
  }

  return { page: 'home', domainSlug: 'all', sectionAnchor: null };
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseHash(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateHome = useCallback((sectionId?: string) => {
    if (sectionId) {
      window.location.hash = `#${sectionId}`;
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    } else {
      window.location.hash = '#/';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateCourses = useCallback((domainSlug = 'all') => {
    const next =
      domainSlug && domainSlug !== 'all'
        ? `#/courses?domain=${encodeURIComponent(domainSlug)}`
        : '#/courses';
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return {
    ...route,
    navigateHome,
    navigateCourses,
  };
}
