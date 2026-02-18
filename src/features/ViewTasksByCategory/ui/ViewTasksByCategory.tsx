import type { FC } from 'react';
import { useParams } from 'react-router';

const ViewTasksByCategory: FC = () => {
  const params = useParams();
  return (
    <div>
      ViewTasksByCategory
      {params.CategoryName}
    </div>
  );
};

export default ViewTasksByCategory;
