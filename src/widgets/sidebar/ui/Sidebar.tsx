import {FC, useState} from 'react';
import s from './Sidebar.module.scss';
import {IoMdArrowDropright} from 'react-icons/io';
import {MOCK_tags} from '@/entities/Tag/';
import {MOCK_tasksCategories} from '@/entities/task';
import {LuArrowLeftFromLine, LuArrowRightFromLine} from 'react-icons/lu';
import {cl} from '@/shared/utils/classNames';
import {FiPlus} from 'react-icons/fi';
import ExpandCategory from '@/features/ExpandCategory/ui/ExpandCategory';
import {Link} from 'react-router';
import {Paths} from '@/shared/config/routes';

interface ISidebarProps {
}

const Sidebar: FC<ISidebarProps> = ({}) => {

  const [minimizeSidebarToggle, setMinimizeSidebarToggle] = useState(false);
  const countTasks = MOCK_tasksCategories.reduce((acc, category) => category.tasks.length + acc, 0);

  const minimizeSidebarHandler = () => {
    setMinimizeSidebarToggle(!minimizeSidebarToggle);
  };


  return (
    <div className={cl(s.sidebar, {[s.minimizeSidebar]: minimizeSidebarToggle})}>
      <div className={s.sidebarContent}>
        <div className={s.headContent}>
          <Link to={Paths.createTask}>
            <button className={s.createTask}>
              <FiPlus/>
              <p>Создать задачу</p>
            </button>
          </Link>
          <div onClick={minimizeSidebarHandler} className={s.minimizeSidebarButton}>
            {minimizeSidebarToggle
              ? <LuArrowRightFromLine/>
              : <LuArrowLeftFromLine/>}
          </div>
        </div>
        {MOCK_tasksCategories.length && <ul className={s.CategoriesTasks}>
          {MOCK_tasksCategories.map((category) =>
            <ExpandCategory category={category} key={category.id}/>,
          )}
        </ul>}
        <ul className={s.Settings}>
          <li><IoMdArrowDropright/>
            <p>⚙️ <span>Стратегии</span></p>
          </li>
          <li><IoMdArrowDropright/>
            <p>🗂 <span>Категории</span></p>
          </li>
        </ul>
        <ul className={s.Statistics}>
          <li><IoMdArrowDropright/>
            <p>📊 <span>Прогресс</span></p>
          </li>
          <li><IoMdArrowDropright/>
            <p>📈 <span>Графики</span></p>
          </li>
        </ul>
        {MOCK_tags.length && <ul className={s.Tags}>
          {MOCK_tags.map(({name, color, counter}) =>
            <Link
              to={Paths.viewTasksByTags.replace(':TagName', name)}
              key={name}>
              <li><IoMdArrowDropright/>
                <p>{color} <span>{name} ({counter})</span></p>
              </li>
            </Link>
          )}
        </ul>}
      </div>
      <div className={s.footer}>
        <p>
          <span>Синхронизировано:</span>
          <span>{new Date().toLocaleTimeString()}</span>
        </p>
        <p>
          <span>Задач на сегодня:</span>
          <span>{countTasks}</span>
        </p>
      </div>
    </div>
  );
};

export default Sidebar;