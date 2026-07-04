import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Theme } from '../types/database';
import { getTheme, getStoredTheme, setTheme as storeTheme, themes } from '../lib/theme';

interface ThemeContextType {
  theme: Theme;
  themeConfig: ReturnType<typeof getTheme>;
  setTheme: (theme: Theme) => void;
  allThemes: typeof themes;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getStoredTheme());

  const setTheme = (t: Theme) => {
    setThemeState(t);
    storeTheme(t);
  };

  const themeConfig = getTheme(theme);

  return (
    <ThemeContext.Provider value={{ theme, themeConfig, setTheme, allThemes: themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
