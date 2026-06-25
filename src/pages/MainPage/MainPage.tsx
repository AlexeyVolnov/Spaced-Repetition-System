import { FC, useEffect } from 'react';
import s from './MainPage.module.scss';
import Sidebar from '@/widgets/Sidebar';
import Header from '@/widgets/Header';
import Content from '@/widgets/Content';
import { ErrorBoundary } from '@/app/ErrorBoundary';

const MainPage: FC = () => {
  useEffect(() => {
    try {
      const random = Math.random() * 10;
      console.log(random);
      if (random > 5) {
        throw new Error('ошибочка 12');
      }
    } catch (e) {
      console.log(e);
    }
  }, []);
  return (
    <div className={s.mainPage}>
      <Header />
      <div className={s.middle}>
        <Sidebar />
        <ErrorBoundary>
          <Content />
        </ErrorBoundary>
      </div>
    </div>
  );
};

export default MainPage;
