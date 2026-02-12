import type {FC} from 'react';
import s from './MainPage.module.scss';
import Sidebar from '@/widgets/Sidebar';
import Header from '@/widgets/Header';
import Content from '@/widgets/Content';

interface IMainPageProps {
}

const MainPage: FC<IMainPageProps> = ({}) => {
  return (
    <div className={s.mainPage}>
      <Header/>
      <div className={s.middle}>
        <Sidebar/>
        <Content/>
      </div>
    </div>
  );
};

export default MainPage;