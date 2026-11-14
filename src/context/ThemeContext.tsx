import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  isManual: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const THEME_STORAGE_KEY = 'fn_portfolio_theme';
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

const getSystemTheme = (): Theme => {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'dark';
};

const applyThemeToDocument = (targetTheme: Theme) => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (targetTheme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.style.colorScheme = targetTheme;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isManual, setIsManual] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' || saved === 'dark';
    }
    return false;
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    let initial: Theme = 'dark';
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
      initial = saved === 'light' || saved === 'dark' ? saved : getSystemTheme();
    }
    applyThemeToDocument(initial);
    return initial;
  });

  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    applyThemeToDocument(theme);
    if (isManual && typeof window !== 'undefined') {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  }, [theme, isManual]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  // Follow OS/system theme changes only if the user hasn't manually toggled yet
  useEffect(() => {
    if (isManual || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (e: MediaQueryListEvent) => {
      setThemeState(e.matches ? 'dark' : 'light');
    };
    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [isManual]);

  const applyThemeWithCrossFade = (nextTheme: Theme) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      setThemeState(nextTheme);
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const commitThemeChange = () => {
      setIsManual(true);
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      applyThemeToDocument(nextTheme);
      setThemeState(nextTheme);
    };

    if (prefersReducedMotion) {
      commitThemeChange();
      return;
    }

    const doc = document as DocumentWithViewTransition;
    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(() => {
        flushSync(commitThemeChange);
      });
      return;
    }

    // Smooth CSS color cross-fade fallback for browsers without View Transitions API
    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    commitThemeChange();
    transitionTimerRef.current = window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
      transitionTimerRef.current = null;
    }, 320);
  };

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    applyThemeWithCrossFade(next);
  };

  const setTheme = (newTheme: Theme) => {
    if (newTheme === theme && isManual) return;
    applyThemeWithCrossFade(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, isManual, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
