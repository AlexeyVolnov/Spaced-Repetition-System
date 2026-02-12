import {FC, SVGProps, useState} from 'react';
import s from './Sidebar.module.scss';
import {IoMdArrowDropright} from 'react-icons/io';
import {MOCK_tags} from '@/entities/Tag/';
import {MOCK_tasksCategories} from '@/entities/task';
import {LuArrowLeftFromLine, LuArrowRightFromLine} from 'react-icons/lu';
import {cl} from '@/shared/utils/classNames';
import {FiPlus} from 'react-icons/fi';

interface ISidebarProps {
}

const Sidebar: FC<ISidebarProps> = ({}) => {
  const [toggle, setToggle] = useState(false);
  const [minimizeSidebarToggle, setMinimizeSidebarToggle] = useState(true);
  const countTasks = MOCK_tasksCategories.reduce((acc,category)=>category.tasks.length+acc,0)
  const minimizeSidebarHandler = () => {
    setMinimizeSidebarToggle(!minimizeSidebarToggle);
  };

//TODO: подумать над тем разбить ли эти вещи ведь rerender идет каждый раз,
// а если разобью как красиво потом подружить их с router
  return (
    <div className={cl(s.sidebar, {[s.minimizeSidebar]: minimizeSidebarToggle})}>
      <div className={s.sidebarContent}>
        <div className={s.headContent}>
          <button className={s.createTask}>
            <FiPlus/>
            <p>Создать задачу</p>
          </button>
          <div onClick={minimizeSidebarHandler} className={s.minimizeSidebarButton}>
            {minimizeSidebarToggle
              ? <LuArrowRightFromLine/>
              : <LuArrowLeftFromLine/>}
          </div>
        </div>
        {MOCK_tasksCategories.length && <ul className={s.CategoriesTasks}>
          {MOCK_tasksCategories.map(({tasks, icon, name, id}) =>
            //TODO: сделать раскрытие списка каскадное
            <li key={id}><IoMdArrowDropright/>
              <p>{(typeof icon === 'string' && icon)} <span>{name} ({tasks.length})</span></p>
            </li>,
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
            <li key={name}><IoMdArrowDropright/>
              <p>{color} <span>{name} ({counter})</span></p>
            </li>)}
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