'use client';

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';

export type Theme = 'cream' | 'akatsuki';

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = 'wedding-theme';
const CHANGE_EVENT = 'wedding-theme-change';

// useSyncExternalStore wiring — sessionStorage is the source of truth. We
// also dispatch a synthetic event when WE write to it so same-tab toggles
// re-render (the native 'storage' event only fires for cross-tab writes).
function subscribe(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot(): Theme {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'akatsuki' ? 'akatsuki' : 'cream';
  } catch {
    return 'cream';
  }
}

// Server always renders cream — there's no sessionStorage on the server
// and we don't want a hydration mismatch even if the user toggled before.
function getServerSnapshot(): Theme {
  return 'cream';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function toggleTheme() {
    const next: Theme = theme === 'cream' ? 'akatsuki' : 'cream';
    try {
      sessionStorage.setItem(STORAGE_KEY, next);
    } catch {
      // sessionStorage may be unavailable (Safari private mode) — the
      // theme will still flip via the dispatched event below, just not
      // persist past a reload.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

// Returns the current theme. Falls back to a no-op cream theme when used
// outside the provider so individual SVG primitives keep working in
// isolation (Storybook, tests, fragments rendered server-side).
export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext) ?? { theme: 'cream', toggleTheme: () => {} };
}
