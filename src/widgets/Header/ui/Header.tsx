import type {FC} from 'react';
import s from './Header.module.scss';
import {ThemeSwitcher} from '@/shared/ui/ThemeSwitcher';
import UserAvatarMenu from './userAvatarMenu';

interface IHeaderProps {
}

const Header: FC<IHeaderProps> = ({}) => {
  return (
    <div className={s.header}>
      <div className={s.leftContent}>
        <p className={s.title}>Spaced Repetition System</p>
      </div>
      <div className={s.rightContent}>
        <ThemeSwitcher/>
        <UserAvatarMenu/>
      </div>
    </div>
  );
};

export default Header;