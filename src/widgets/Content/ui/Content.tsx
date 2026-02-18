import type { FC } from 'react';
import s from './Content.module.scss';
import ContentRouter from '@/widgets/Content/ContentRouter';

const Content: FC = () => (
  <div className={s.content}>
    <ContentRouter />
  </div>
);

export default Content;
