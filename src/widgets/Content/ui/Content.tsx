import type {FC} from 'react';
import s from './Content.module.scss';
import ContentRouter from '@/widgets/Content/ContentRouter';

interface IContentProps {
}

const Content: FC<IContentProps> = ({}) => {
  return (
    <div className={s.content}>
      <ContentRouter/>
    </div>
  );
};

export default Content;