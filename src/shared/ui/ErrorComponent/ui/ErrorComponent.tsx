import type { FC } from 'react';
import s from './ErrorComponent.module.scss';
import { useTranslation } from 'react-i18next';

interface IErrorComponentProps {}

const ErrorComponent: FC<IErrorComponentProps> = ({}) => {
  const {t} = useTranslation();
  const reloadPage = ()=>{
    location.reload()
  }
  return (
    <div className={s.errorComponent}>
      <h4>
        {t('Произошла непредвиденная ошибка')}
      </h4>
      <button onClick={reloadPage}>{t('обновить страницу')}</button>
    </div>
  )
};

export default ErrorComponent;
