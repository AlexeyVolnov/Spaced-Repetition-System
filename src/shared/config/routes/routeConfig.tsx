import { RouteProps } from 'react-router';
import { JSX, Suspense } from 'react';
import ViewTasksByTags from '@/features/ViewTasksByTags';
import { LazyCreateTaskWindow } from '@/features/CreateTaskWindow/LazyCreateTaskWindow';
import { LazyEditTaskWindow } from '@/features/EditTaskWindow/LazyEditTaskWindow';
import { LazyViewTasksByCategory } from '@/features/ViewTasksByCategory/LazyViewTasksByCategory';
import Loaders from '@/shared/ui/Loaders/Loaders';

export const Paths = {
  root: '/',
  createTask: '/create-task',
  editTask: '/edit-task/:idTask',
  viewTasksByCategory: '/view-tasks-by-category/:CategoryName',
  viewTasksByTags: '/view-tasks-by-tags/:TagName',
} as const;

type RouteConfig = {
  [key in keyof typeof Paths]: {
    path: (typeof Paths)[key];
    element: JSX.Element;
  } & Partial<RouteProps>;
};

export const routesConfig: RouteConfig = {
  root: {
    path: Paths.root,
    element: (
      <Suspense fallback={<Loaders />}>
        <LazyCreateTaskWindow />
      </Suspense>
    ),
  },
  editTask: {
    path: Paths.editTask,
    element: (
      <Suspense fallback={<Loaders />}>
        <LazyEditTaskWindow />
      </Suspense>
    ),
  },
  viewTasksByCategory: {
    path: Paths.viewTasksByCategory,
    element: (
      <Suspense fallback={<Loaders />}>
        <LazyViewTasksByCategory />
      </Suspense>
    ),
  },
  viewTasksByTags: {
    path: Paths.viewTasksByTags,
    element: <ViewTasksByTags />,
  },
  createTask: {
    path: Paths.createTask,
    element: (
      <Suspense fallback={<Loaders />}>
        <LazyCreateTaskWindow />
      </Suspense>
    ),
  },
};
