import type { FC } from 'react';
import { useParams } from 'react-router';
import s from './EditTaskWindow.module.scss';

const EditTaskWindow: FC = () => {
  const params = useParams();
  console.log(params);
  return <div className={s.editTaskWindow}>окно редактирования задачи {params.idTask}</div>;
};

export default EditTaskWindow;
