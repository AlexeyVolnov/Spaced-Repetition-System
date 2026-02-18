import type {FC} from 'react';
import s from './ViewTasksByTags.module.scss';
import {useParams} from 'react-router';

interface IViewAllTasksByTagsProps {
}

const ViewAllTasksByTags: FC<IViewAllTasksByTagsProps> = ({}) => {
  const params = useParams();
  return (
    <div>
      ViewAllTasksByTags {params.TagName}
    </div>
  );
};

export default ViewAllTasksByTags;