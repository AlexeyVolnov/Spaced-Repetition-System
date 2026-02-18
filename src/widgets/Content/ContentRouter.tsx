import {FC, Suspense} from 'react';
import s from './ContentRouter.module.scss';
import {routesConfig} from '@/shared/config/routes';
import {Route, Routes} from 'react-router';

interface IContentRouterProps {
}

const ContentRouter: FC<IContentRouterProps> = ({}) => {
  return (
    <Suspense>
      <Routes>
        {Object.values(routesConfig).map((props)=>
          <Route key={props.path} {...props}></Route>
        )}
      </Routes>
    </Suspense>
  );
};

export default ContentRouter;