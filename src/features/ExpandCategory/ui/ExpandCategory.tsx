import {FC, MouseEventHandler, useState} from 'react';
import s from './ExpandCategory.module.scss';
import {ICategoryTasks, ITask} from '@/entities/task';
import {IoMdArrowDropright} from 'react-icons/io';
import Task from '@/features/ExpandCategory/ui/Task/Task';
import {cl} from '@/shared/utils/classNames';

interface IExpandCategoryProps {
  category: ICategoryTasks;
}

const ExpandCategory: FC<IExpandCategoryProps> = ({category}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const {id, tasks, icon, name} = category;

  const expandCategoryHandler: MouseEventHandler<HTMLLIElement> = (e) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).closest(`.${s.categoryHead}`)) {
      setIsExpanded(!isExpanded);
    }
  };
  const handleTaskClick = (task: ITask) => {
    console.log('Клик по задаче:', task.name);
  };

  return (
    <li className={cl(s.category, {[s.expanded]: isExpanded})} onClick={expandCategoryHandler} key={id}>
      <div className={s.categoryHead}>
        <IoMdArrowDropright className={s.arrowIcon} style={{transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)'}}/>
        <p>{(typeof icon === 'string' && icon)} <span>{name} ({tasks.length})</span></p>
      </div>

      {isExpanded && (
        <ul className={s.tasks}>
          {tasks.map((task) => (
            <Task
              key={task.id}
              onClick={(e) => {
                e.stopPropagation();
                handleTaskClick(task);
              }}
              task={task}/>
          ))}
        </ul>
      )}
    </li>
  );
};

export default ExpandCategory;