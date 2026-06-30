import type { FC } from 'react';
import { cl } from '@/shared/utils/classNames';
import s from './Button.module.scss';

interface IButtonProps {
  size: 'small' | 'min' | 'max';
}

const Button: FC<IButtonProps> = ({ size }) => {
  return (
    <div className={cl(s.button, {}, [s[size]])}>
      {/* eslint-disable-next-line i18next/no-literal-string */}
      <button>кнопка</button>
    </div>
  );
};

export default Button;
