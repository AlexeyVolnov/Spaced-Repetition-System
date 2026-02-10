import type {FC} from 'react';
import s from './Header.module.scss';
import {ThemeSwitcher} from '@/widgets/ThemeSwitcher';

interface IHeaderProps {
}

const Header: FC<IHeaderProps> = ({}) => {
  return (
    <div className={s.header}>
       <div className={s.leftContent}></div>
      <div className={s.rightContent}>
        <ThemeSwitcher/>
      </div>
    </div>
  );
};

export default Header;