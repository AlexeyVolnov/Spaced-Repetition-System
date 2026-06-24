import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import s from './NotFoundPage.module.scss';

interface INotFoundPageProps {}

const NotFoundPage: FC<INotFoundPageProps> = ({}) => {
  const { t, i18n } = useTranslation();
  return (
    <div className={s.notFoundPage}>
      <div
        className={s.content}
        onClick={() => {
          i18n.changeLanguage(i18n.language === 'en' ? 'ru' : 'en');
        }}
      >
        {t('notFoundPage')}
      </div>
    </div>
  );
};

export default NotFoundPage;
