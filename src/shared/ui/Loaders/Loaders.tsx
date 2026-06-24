import './Loaders.scss';
import { FC } from 'react';
import { cl } from '@/shared/utils/classNames';

interface ILoaderProps {
  className?: string;
}

const Loaders: FC<ILoaderProps> = ({ className }) => {
  return <div className={cl('lds-dual-ring', {}, [className])}></div>;
};

export default Loaders;
