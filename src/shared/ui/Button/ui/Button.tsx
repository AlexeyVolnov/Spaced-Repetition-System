import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { cl } from '@/shared/utils/classNames';
import s from './Button.module.scss';

interface IButtonProps {
  size: 'small' | 'min' | 'max';
}

const Button: FC<IButtonProps> = ({ size }) => {
  const { t } = useTranslation();
  return (
    <div className={cl(s.button, {}, [s[size]])}>
      <button>{t('кнопка')}</button>
    </div>
  );
};

export default Button;
