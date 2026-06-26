import { FC } from 'react';
import { Route, Routes } from 'react-router';
import { routesConfig } from '@/shared/config/routes';

const ContentRouter: FC = () => {
  return (
    <Routes>
      {Object.values(routesConfig).map(
        (props: (typeof routesConfig)[keyof typeof routesConfig]) => (
          <Route key={props.path} {...props} />
        )
      )}
    </Routes>
  );
};

export default ContentRouter;
