import {useContext} from 'react';
import ThemeContext, {IThemesContext} from '@/providers/ThemeProvider/ThemeContext';



export function useTheme ():IThemesContext{
   const {themeApp,toggleThemeApp} = useContext(ThemeContext);

   return {themeApp,toggleThemeApp}
}