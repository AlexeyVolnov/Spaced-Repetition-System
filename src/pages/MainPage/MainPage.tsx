import type {FC} from 'react';
import s from './MainPage.module.scss';
import Sidebar from '@/widgets/Sidebar';
import Header from '@/widgets/Header';
import Content from '@/widgets/Content';
import Footer from '@/widgets/Footer';

interface IMainPageProps {
}

const MainPage: FC<IMainPageProps> = ({}) => {
  return (
    <div className={s.mainPage}>
      <Header/>
      <Sidebar/>
      <Content/>
      <Footer/>
    </div>
  );
};

export default MainPage;