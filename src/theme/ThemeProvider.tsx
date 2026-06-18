import React, { createContext, useContext, useMemo } from 'react';
import type { ThemeMatrix } from '../types';
import { useThemeStore } from '../store/themeStore';
import { defaultTheme } from './index';
import { resolveTheme } from './palettes';

interface ThemeContextValue {
  theme: ThemeMatrix;
}

const ThemeContext = createContext<ThemeContextValue>({ theme: defaultTheme });

interface ThemeProviderProps {
  theme: ThemeMatrix;
  children: React.ReactNode;
}

// OTA theme from payload — nested blocks sample colors from here, not hardcoded
export function ThemeProvider({ theme, children }: ThemeProviderProps) {
  const isDark = useThemeStore((s) => s.isDark);

  const value = useMemo(
    () => ({
      theme: resolveTheme({ ...defaultTheme, ...theme }, isDark),
    }),
    [theme, isDark],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext).theme;
}
