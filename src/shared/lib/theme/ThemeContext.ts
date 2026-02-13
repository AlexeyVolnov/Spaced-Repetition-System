import {createContext} from 'react';
import {EnumThemes, IThemesContext} from './types';


export const ThemeContext = createContext<IThemesContext>({
  themeApp: EnumThemes.LIGHT,
  toggleThemeApp: (theme: EnumThemes) => {
  },
});



