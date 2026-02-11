import React, {FC} from 'react';
import '@/app/styles/App.scss';
import ThemeProvider from '@/app/providers/ThemeProvider/ui/ThemeProvider';
import MainPage from '@/pages/MainPage/MainPage';


const App: FC = () => {

    return (
      <ThemeProvider classes={'app'}>
        <MainPage/>
      </ThemeProvider>
    );
  }
;

export default App;