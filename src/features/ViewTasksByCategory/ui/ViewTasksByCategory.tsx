import type {FC} from 'react';
import s from './ViewTasksByCategory.module.scss';
import {useParams} from 'react-router';

interface IViewAllTasksByCategoriesProps {
}

const ViewTasksByCategory: FC<IViewAllTasksByCategoriesProps> = ({}) => {
  const params = useParams();
  return (
    <div>
      ViewTasksByCategory {params.CategoryName}
    </div>
  );
};

export default ViewTasksByCategory;