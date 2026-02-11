import {FC, ReactNode, useCallback, useMemo, useState} from 'react';
import ThemeContext, {EnumThemes} from '@/providers/ThemeProvider/ThemeContext';
import {cl} from '@/shared/utils/classNames';

interface IThemeProviderProps {
  children: ReactNode;
  classes?: string;
}

const ThemeProvider: FC<IThemeProviderProps> = ({children, classes}) => {
  const [theme, setTheme] = useState<EnumThemes>(localStorage.getItem('theme') as EnumThemes || EnumThemes.LIGHT);
  const changeThemeMemo = useCallback((theme: EnumThemes) => {
    localStorage.setItem('theme', theme);
    setTheme((prevState) => prevState !== theme ? theme : prevState);
  }, []);

  const defaultProps = useMemo(() => (
    {
      themeApp: theme,
      toggleThemeApp: changeThemeMemo,
    }
  ), [changeThemeMemo, theme]);
  return (
    <ThemeContext
      value={defaultProps}>
      <div className={cl(classes || 'themeContainer',{},[theme])}>
        {children}
      </div>
    </ThemeContext>
  );
};

export default ThemeProvider;