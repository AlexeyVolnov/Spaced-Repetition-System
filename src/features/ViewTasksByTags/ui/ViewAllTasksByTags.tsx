import type { FC } from 'react';
import { useParams } from 'react-router';
import s from './ViewTasksByTags,module.scss';

const ViewAllTasksByTags: FC = () => {
  const params = useParams();
  return <div className={s.viewAllTasksByTags}>ViewAllTasksByTags {params.TagName}</div>;
};

export default ViewAllTasksByTags;
