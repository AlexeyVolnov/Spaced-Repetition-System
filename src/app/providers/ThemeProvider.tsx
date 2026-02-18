import { FC, ReactNode, useCallback, useMemo, useState } from 'react';
import { cl } from '@/shared/utils/classNames';
import { EnumThemes } from '@/shared/lib/theme';
import { ThemeContext } from '@/shared/lib/theme/ThemeContext';

interface IThemeProviderProps {
  children: ReactNode;
  classes?: string;
}

const ThemeProvider: FC<IThemeProviderProps> = ({ children, classes }) => {
  const [theme, setTheme] = useState<EnumThemes>(
    (localStorage.getItem('theme') as EnumThemes) || EnumThemes.LIGHT
  );
  const changeThemeMemo = useCallback((theme: EnumThemes) => {
    localStorage.setItem('theme', theme);
    setTheme((prevState) => (prevState !== theme ? theme : prevState));
  }, []);

  const defaultProps = useMemo(
    () => ({
      themeApp: theme,
      toggleThemeApp: changeThemeMemo,
    }),
    [changeThemeMemo, theme]
  );
  return (
    <ThemeContext value={defaultProps}>
      <div data-theme={theme} className={cl(classes || 'themeContainer')}>
        {children}
      </div>
    </ThemeContext>
  );
};

export default ThemeProvider;
