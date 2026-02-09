import App from './App';
import {createRoot} from 'react-dom/client';
import {StrictMode} from 'react';
import '@/app/styles/index.scss';
import {BrowserRouter, HashRouter} from 'react-router';
import '@/shared/config/i18n/i18n';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App/>
    </BrowserRouter>
  </StrictMode>,
);