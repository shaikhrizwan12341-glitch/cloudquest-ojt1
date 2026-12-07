import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | { page: 'home' }
  | { page: 'module'; moduleId: number }
  | { page: 'result'; moduleId: number };

function parseHash(rawHash: string): AppRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'home') {
    return { page: 'home' };
  }

  const moduleMatch = cleaned.match(/^module\/(\d+)$/);
  if (moduleMatch) {
    const id = Number(moduleMatch[1]);
    if (id >= 1 && id <= 17) {
      return { page: 'module', moduleId: id };
    }
  }

  const resultMatch = cleaned.match(/^result\/(\d+)$/);
  if (resultMatch) {
    const id = Number(resultMatch[1]);
    if (id >= 1 && id <= 17) {
      return { page: 'result', moduleId: id };
    }
  }

  return { page: 'home' };
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(() => parseHash(window.location.hash));

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/home');
    }

    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((path: string) => {
    const target = path.startsWith('#') ? path : `#${path}`;
    if (window.location.hash === target) {
      setRoute(parseHash(target));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = target;
  }, []);

  return { route, navigate };
}
