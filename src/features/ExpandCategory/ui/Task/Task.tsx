import type {FC, MouseEventHandler} from 'react';
import s from './Task.module.scss';
import {ITask} from '@/entities/task';
import {GoCheckCircle} from 'react-icons/go';
import {MdOutlineRadioButtonUnchecked} from 'react-icons/md';
import {cl} from '@/shared/utils/classNames';
import {BsThreeDotsVertical} from 'react-icons/bs';

interface ITaskProps {
  task: ITask;
  onClick?: MouseEventHandler<HTMLLIElement>;
}

const Task: FC<ITaskProps> = ({task}) => {
  const {name, id, completed, endDate, createdDate, tags, description} = task;

  const taskHandler = () => {

  };
  return (
    <li onClick={taskHandler} className={cl(s.task, {[s.completed]: completed})}>
      <p className={s.nameTask}>{name}</p>
      <div className={s.additional}>
        {!completed && <div className={s.settings}><BsThreeDotsVertical/></div>}
        <div className={s.icon}>{completed ? <GoCheckCircle/> : <MdOutlineRadioButtonUnchecked/>}</div>
      </div>
    </li>
  );
};

export default Task;