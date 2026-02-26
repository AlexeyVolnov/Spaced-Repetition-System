import type { FC } from 'react';
import { ITask } from '../../types';

interface ITodoListProps {
  tasks: ITask[];
}

const TodoList: FC<ITodoListProps> = ({ tasks }) => {
  if (tasks.length === 0) return <div data-testid="empty-list">Список пуст</div>;
  return (
    <ul data-testid="todo-list">
      {tasks.map(({ id, title, completed }) => (
        <li data-testid={`todo-item-${id}`} key={id}>
          {title}: {String(completed)}
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
