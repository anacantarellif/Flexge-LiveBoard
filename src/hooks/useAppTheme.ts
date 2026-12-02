import { useCallback, useEffect, useState } from 'react';

export type AppTheme = 'dark' | 'light';

const STORAGE_KEY = 'mindweave-theme';

function readInitialTheme(): AppTheme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

export function useAppTheme() {
  const [appTheme, setAppThemeState] = useState<AppTheme>(readInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (appTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', appTheme === 'dark' ? '#090d16' : '#f5f6fb');
    }
    try {
      localStorage.setItem(STORAGE_KEY, appTheme);
    } catch {
      // Ignore storage access errors
    }
  }, [appTheme]);

  const setAppTheme = useCallback((next: AppTheme) => {
    setAppThemeState(next);
  }, []);

  const toggleAppTheme = useCallback(() => {
    setAppThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { appTheme, setAppTheme, toggleAppTheme };
}
