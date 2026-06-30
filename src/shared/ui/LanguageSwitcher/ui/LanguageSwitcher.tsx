import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import s from './LanguageSwitcher.module.scss';

const LanguageSwitcher: FC = () => {
  const { i18n } = useTranslation();
  const changeLanguageHandler = () => {
    i18n.changeLanguage(i18n.language === 'ru' ? 'en' : 'ru');
  };
  return (
    <div className={s.languageSwitcher}>
      <button onClick={changeLanguageHandler} className={s.changeLanguagesButton}>
        {i18n.language}
      </button>
    </div>
  );
};

export default LanguageSwitcher;
