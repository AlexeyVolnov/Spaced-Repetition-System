import type {FC} from 'react';
import s from './Header.module.scss';
import {ThemeSwitcher} from '@/widgets/ThemeSwitcher';
import UserAvatarMenu from './userAvatarMenu';

interface IHeaderProps {
}

const Header: FC<IHeaderProps> = ({}) => {
  return (
    <div className={s.header}>
      <div className={s.leftContent}></div>
      <div className={s.rightContent}>
        <ThemeSwitcher/>
        <UserAvatarMenu/>
      </div>
    </div>
  );
};

export default Header;