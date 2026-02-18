import React, { FC, SVGProps } from 'react';
import s from './ThemeSwitcher.module.scss';
import { cl } from '@/shared/utils/classNames';
import IconDark from '@/shared/assets/icons/theme-dark.svg';
import IconLight from '@/shared/assets/icons/theme-light.svg';
import { EnumThemes, useTheme } from '@/shared/lib/theme';

const ThemeSwitcher: FC = () => {
  const { themeApp, toggleThemeApp } = useTheme();
  const iconSettings: SVGProps<SVGSVGElement> = {
    width: 25,
    height: 25,
    'aria-hidden': 'true',
  };

  let Icon!: FC<SVGProps<SVGSVGElement>>;
  let theme;
  switch (themeApp) {
    case EnumThemes.DARK:
      Icon = IconLight;
      theme = EnumThemes.LIGHT;
      break;
    case EnumThemes.LIGHT:
      Icon = IconDark;
      theme = EnumThemes.DARK;
      break;
    default:
      Icon = IconDark;
      theme = EnumThemes.DARK;
  }
  const onClickThemeSwitcher = () => toggleThemeApp(theme);
  return (
    <button type="button" className={cl(s.toggleTheme)} onClick={onClickThemeSwitcher}>
      <button type="button" className={s.themeSwitcher}>
        <Icon {...iconSettings} />
      </button>
    </button>
  );
};

export default ThemeSwitcher;
