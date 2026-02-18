import { RouteProps } from 'react-router';
import { JSX } from 'react';
import CreateTaskWindow from '@/features/CreateTaskWindow';
import EditTaskWindow from '@/features/EditTaskWindow';
import ViewTasksByCategory from '@/features/ViewTasksByCategory';
import ViewTasksByTags from '@/features/ViewTasksByTags';

export const Paths = {
  root: '/',
  createTask: '/create-task',
  editTask: '/edit-task/:idTask',
  viewTasksByCategory: '/view-tasks-by-category/:CategoryName',
  viewTasksByTags: '/view-tasks-by-tags/:TagName',
} as const;

type MappedType<T> = {
  [key in keyof T]: {
    path: T[key];
    element: JSX.Element;
  } & Partial<RouteProps>;
};

export const routesConfig: MappedType<typeof Paths> = {
  root: {
    path: Paths.root,
    element: <CreateTaskWindow />,
  },
  editTask: {
    path: Paths.editTask,
    element: <EditTaskWindow />,
  },
  viewTasksByCategory: {
    path: Paths.viewTasksByCategory,
    element: <ViewTasksByCategory />,
  },
  viewTasksByTags: {
    path: Paths.viewTasksByTags,
    element: <ViewTasksByTags />,
  },
  createTask: {
    path: Paths.createTask,
    element: <CreateTaskWindow />,
  },
};
