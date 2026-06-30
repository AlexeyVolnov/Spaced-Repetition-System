import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import s from './ErrorComponent.module.scss';

const ErrorComponent: FC = () => {
  const { t } = useTranslation();
  const reloadPage = () => {
    window.location.reload();
  };
  return (
    <div className={s.errorComponent}>
      <h4>{t('Произошла непредвиденная ошибка')}</h4>
      <button onClick={reloadPage}>{t('обновить страницу')}</button>
    </div>
  );
};

export default ErrorComponent;
