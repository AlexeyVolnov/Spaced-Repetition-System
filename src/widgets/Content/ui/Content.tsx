import type {FC} from 'react';
import s from './Content.module.scss';

interface IContentProps {
}

const Content: FC<IContentProps> = ({}) => {
  return (
    <div className={s.content}>

    </div>
  );
};

export default Content;