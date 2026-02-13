export enum EnumThemes {
  LIGHT = 'light',
  DARK = 'dark',
}


export interface IThemesContext {
  themeApp: EnumThemes;
  toggleThemeApp: (theme: EnumThemes) => void;
}