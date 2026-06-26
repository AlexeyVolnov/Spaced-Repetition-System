import { FC, useState } from 'react';
import { IoMdArrowDropright } from 'react-icons/io';
import { LuArrowLeftFromLine, LuArrowRightFromLine } from 'react-icons/lu';
import { FiPlus } from 'react-icons/fi';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import s from './Sidebar.module.scss';
import { MOCK_TAGS } from '@/entities/Tag/';
import { MOCK_TASKS_CATEGORIES } from '@/entities/task';
import { cl } from '@/shared/utils/classNames';
import ExpandCategory from '@/features/ExpandCategory/ui/ExpandCategory';
import { Paths } from '@/shared/config/routes';

const Sidebar: FC = () => {
  const [minimizeSidebar, setMinimizeSidebar] = useState(false);
  const { t } = useTranslation();
  const countTasks = MOCK_TASKS_CATEGORIES.reduce(
    (acc, category) => category.tasks.length + acc,
    0
  );

  const minimizeSidebarHandler = () => {
    setMinimizeSidebar(!minimizeSidebar);
  };

  return (
    <div data-testid="sidebar" className={cl(s.sidebar, { [s.minimizeSidebar]: minimizeSidebar })}>
      <div className={s.sidebarContent}>
        <div className={s.headContent}>
          <Link to={Paths.createTask}>
            <button type="button" className={s.createTask}>
              <FiPlus />
              <p>Создать задачу</p>
            </button>
          </Link>
          <button
            type="button"
            data-testid="buttonToggle"
            onClick={minimizeSidebarHandler}
            className={s.minimizeSidebarButton}
          >
            {minimizeSidebar ? <LuArrowRightFromLine /> : <LuArrowLeftFromLine />}
          </button>
        </div>
        {MOCK_TASKS_CATEGORIES.length > 0 && (
          <ul className={s.CategoriesTasks}>
            {MOCK_TASKS_CATEGORIES.map((category) => (
              <ExpandCategory category={category} key={category.id} />
            ))}
          </ul>
        )}
        <ul className={s.Settings}>
          <li>
            <IoMdArrowDropright />
            <p>
              <span>⚙️</span>
              <span>Стратегии</span>
            </p>
          </li>
          <li>
            <IoMdArrowDropright />
            <p>
              <span>🗂</span>
              <span>Категории</span>
            </p>
          </li>
        </ul>
        <ul className={s.Statistics}>
          <li>
            <IoMdArrowDropright />
            <p>
              📊
              <span>Прогресс</span>
            </p>
          </li>
          <li>
            <IoMdArrowDropright />
            <p>
              📈
              <span>Графики</span>
            </p>
          </li>
        </ul>
        {MOCK_TAGS.length && (
          <ul className={s.Tags}>
            {MOCK_TAGS.map(({ name, color, counter }) => (
              <Link to={Paths.viewTasksByTags.replace(':TagName', name)} key={name}>
                <li>
                  <IoMdArrowDropright />
                  <p>
                    <span>{color}</span>
                    <span>{name}</span>
                    <span>{`(${counter})`}</span>
                  </p>
                </li>
              </Link>
            ))}
          </ul>
        )}
      </div>
      <div className={s.footer}>
        <p>
          <span>{t('Синхронизировано')}:</span>
          <span>{new Date().toLocaleTimeString()}</span>
        </p>
        <p>
          <span>{t('Задач на сегодня')}:</span>
          <span>{countTasks}</span>
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
