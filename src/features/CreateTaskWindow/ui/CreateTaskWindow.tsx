import type {FC} from 'react';
import s from './CreateTaskWindow.module.scss';

interface ICreateTaskWindowProps {
}

const CreateTaskWindow: FC<ICreateTaskWindowProps> = ({}) => {
  return (
    <div className={s.createTaskWindow}>
     окно создания задачи
    </div>
  );
};

export default CreateTaskWindow;