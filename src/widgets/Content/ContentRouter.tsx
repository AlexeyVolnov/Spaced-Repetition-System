import { FC, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { routesConfig } from '@/shared/config/routes';

const ContentRouter: FC = () => (
  <Suspense>
    <Routes>
      {Object.values(routesConfig).map(
        (props: (typeof routesConfig)[keyof typeof routesConfig]) => (
          <Route key={props.path} {...props} />
        )
      )}
    </Routes>
  </Suspense>
);

export default ContentRouter;
