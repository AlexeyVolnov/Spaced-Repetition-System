import { render, screen, test, describe } from '../imports';
import TodoList from './ui/TodoList';
import { ITask } from '@/shared/ui/return/types';

describe('TodoList', () => {
  const setup = (tasks: ITask[]) => {
    render(<TodoList tasks={tasks} />);
    const listElement = screen.queryByTestId('todo-list');
    const emptyListElement = screen.queryByTestId('empty-list');
    return { listElement, emptyListElement };
  };
  test('render with empty list', () => {
    const { emptyListElement, listElement } = setup([]);
    expect(listElement).not.toBeInTheDocument();
    expect(emptyListElement).toBeInTheDocument();
  });
  test('render list', () => {
    const list = [
      { id: 1, title: 'one', completed: false },
      { id: 2, title: 'two', completed: true },
    ];
    const { emptyListElement, listElement } = setup(list);
    expect(emptyListElement).not.toBeInTheDocument();
    expect(listElement).toBeInTheDocument();
    list.forEach((task) => {
      expect(screen.getByTestId(`todo-item-${task.id}`)).toBeInTheDocument();
      expect(screen.getByText(`${task.title}: ${task.completed}`)).toBeInTheDocument();
    });
  });
});
