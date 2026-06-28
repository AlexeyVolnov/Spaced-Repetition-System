import type { FC } from 'react';
import s from './Header.module.scss';
import { ThemeSwitcher } from '@/shared/ui/ThemeSwitcher';
import UserAvatarMenu from '@/widgets/Header/ui/userAvatarMenu';
import LanguageSwitcher from '@/shared/ui/LanguageSwitcher/ui/LanguageSwitcher';

const Header: FC = () => (
  <div className={s.header}>
    <div className={s.leftContent}>
      {/* eslint-disable-next-line i18next/no-literal-string */}
      <p className={s.title}>Spaced Repetition System</p>
    </div>
    <div className={s.rightContent}>
      <LanguageSwitcher />
      <ThemeSwitcher />
      <UserAvatarMenu />
    </div>
  </div>
);

export default Header;
