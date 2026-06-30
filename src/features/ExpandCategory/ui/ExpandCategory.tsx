import { FC, MouseEventHandler, useState } from 'react';
import { IoMdArrowDropright } from 'react-icons/io';
import { Link } from 'react-router';
import s from './ExpandCategory.module.scss';
import { ICategoryTasks, ITask } from '@/entities/task';
import Task from '@/features/ExpandCategory/ui/Task/Task';
import { cl } from '@/shared/utils/classNames';
import { Paths } from '@/shared/config/routes';

interface IExpandCategoryProps {
  category: ICategoryTasks;
}

const ExpandCategory: FC<IExpandCategoryProps> = ({ category }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { id, tasks, icon, name } = category;

  const expandCategoryHandler: MouseEventHandler<HTMLLIElement> = (e) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).closest(`.${s.categoryHead}`)) {
      setIsExpanded(!isExpanded);
    }
  };
  const handleTaskClick = (task: ITask) => {
    console.log('Клик по задаче:', task.name);
  };

  return (
    <li
      className={cl(s.category, { [s.expanded]: isExpanded })}
      onClick={expandCategoryHandler}
      key={id}
    >
      <Link
        to={(!isExpanded && Paths.viewTasksByCategory.replace(':CategoryName', name)) || Paths.root}
      >
        <div className={s.categoryHead}>
          <IoMdArrowDropright
            className={s.arrowIcon}
            style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
          />
          <p>
            {typeof icon === 'string' && icon}{' '}
            <span>
              {name} ({tasks.length})
            </span>
          </p>
        </div>
      </Link>

      {isExpanded && (
        <ul className={s.tasks}>
          {tasks.map((task) => (
            <Link
              key={task.id}
              onClick={(e) => {
                e.stopPropagation();
                handleTaskClick(task);
              }}
              to={Paths.editTask.replace(':idTask', task.id)}
            >
              <Task task={task} />
            </Link>
          ))}
        </ul>
      )}
    </li>
  );
};

export default ExpandCategory;
