import type { FC } from 'react';
import { GoCheckCircle } from 'react-icons/go';
import { MdOutlineRadioButtonUnchecked } from 'react-icons/md';
import { BsThreeDotsVertical } from 'react-icons/bs';
import s from './Task.module.scss';
import { ITask } from '@/entities/task';
import { cl } from '@/shared/utils/classNames';

interface ITaskProps {
  task: ITask;
}

const Task: FC<ITaskProps> = ({ task }) => {
  const { name, completed } = task;

  const taskHandler = () => {};
  return (
    <li onClick={taskHandler} className={cl(s.task, { [s.completed]: completed })}>
      <p className={s.nameTask}>{name}</p>
      <div className={s.additional}>
        {!completed && (
          <div className={s.settings}>
            <BsThreeDotsVertical />
          </div>
        )}
        <div className={s.icon}>
          {completed ? <GoCheckCircle /> : <MdOutlineRadioButtonUnchecked />}
        </div>
      </div>
    </li>
  );
};

export default Task;
