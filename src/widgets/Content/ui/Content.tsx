import type { FC } from 'react';
import s from './Content.module.scss';
import ContentRouter from '@/widgets/Content/ContentRouter';

const Content: FC = () => {
  throw new Error()
  return (
    <div className={s.content}>
      <ContentRouter />
    </div>
  );
}

export default Content;
