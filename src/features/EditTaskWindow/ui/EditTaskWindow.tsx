import type {FC} from 'react';
import s from './EditTaskWindow.module.scss';
import {useNavigate, useParams} from 'react-router';

interface IEditTaskWindowProps {
}

const EditTaskWindow: FC<IEditTaskWindowProps> = ({}) => {
  const params = useParams();
  console.log(params);
  return (
    <div className={s.editTaskWindow}>
     окно редактирования задачи {params.idTask}
    </div>
  );
};

export default EditTaskWindow;