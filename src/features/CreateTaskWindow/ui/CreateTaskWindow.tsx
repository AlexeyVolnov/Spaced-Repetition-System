import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import s from './CreateTaskWindow.module.scss';

const CreateTaskWindow: FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <div className={s.createTaskWindow}>{t('окно создания задачи')}</div>
    </div>
  );
};
export default CreateTaskWindow;
