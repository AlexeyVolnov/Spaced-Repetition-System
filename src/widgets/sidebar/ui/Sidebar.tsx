import {FC, useState} from 'react';
import s from './Sidebar.module.scss';


interface ISidebarProps {
}

const Sidebar: FC<ISidebarProps> = ({}) => {
  const [toggle, setToggle] = useState(false);

  return (
    <div className={s.sidebar }>


    </div>
  );
};

export default Sidebar;