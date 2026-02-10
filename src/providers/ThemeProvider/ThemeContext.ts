import {createContext} from 'react';

export enum EnumThemes {
  LIGHT = 'light',
  DARK = 'dark',
  PASTEL = 'pastel'
}


export interface IThemesContext {
  themeApp:EnumThemes
  toggleThemeApp: (theme:EnumThemes) => void
}

const ThemeContext = createContext<IThemesContext>({
  themeApp:EnumThemes.LIGHT,
  toggleThemeApp: (theme:EnumThemes) => {}
});



export default ThemeContext