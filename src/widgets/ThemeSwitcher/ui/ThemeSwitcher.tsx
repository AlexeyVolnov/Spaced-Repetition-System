import React, {FC, SVGProps} from 'react';
import s from './ThemeSwitcher.module.scss';
import {cl} from '@/shared/utils/classNames';
import IconDark from '@/shared/assets/icons/theme-dark.svg';
import IconLight from '@/shared/assets/icons/theme-light.svg';
import IconPastel from '@/shared/assets/icons/theme-pastel.svg';
import {useTheme} from '@/providers/ThemeProvider/useTheme';
import {EnumThemes} from '@/providers/ThemeProvider/ThemeContext';


const ThemeSwitcher: FC = () => {
  const {themeApp, toggleThemeApp} = useTheme();
  const iconSettings: SVGProps<SVGSVGElement> = {
    width: 25,
    height: 25,
    'aria-hidden': 'true',
  };

  let Icon!: FC<SVGProps<SVGSVGElement>>;
  let theme;
  switch (themeApp) {
    case EnumThemes.DARK: {
      Icon = IconDark;
      theme = EnumThemes.LIGHT;
      break;
    }
    case EnumThemes.LIGHT: {
      Icon = IconLight;
      theme = EnumThemes.PASTEL;
      break;
    }
    case EnumThemes.PASTEL: {
      Icon = IconPastel;
      theme = EnumThemes.DARK;
      break;
    }
    default:
      theme = EnumThemes.LIGHT;
  }
  const onClickThemeSwitcher = () => toggleThemeApp(theme);
  return (
    <div
      className={cl(s.toggleTheme)}
      onClick={onClickThemeSwitcher}
    >
      <button>
        {<Icon {...iconSettings}/>}
      </button>
    </div>
  );
};

export default ThemeSwitcher;