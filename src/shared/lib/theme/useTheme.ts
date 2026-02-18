import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import { IThemesContext } from './types';

export function useTheme(): IThemesContext {
  const { themeApp, toggleThemeApp } = useContext(ThemeContext);

  return { themeApp, toggleThemeApp };
}
