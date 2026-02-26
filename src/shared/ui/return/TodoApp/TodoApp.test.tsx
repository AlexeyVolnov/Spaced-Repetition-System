import { render, screen, test, userEvent, describe, waitFor } from '../imports';
import TodoApp from '@/shared/ui/return/TodoApp/ui/TodoApp';
import { todos } from '../msw/mocks/mocksTodo';

describe('TodoApp', () => {
  test('should render TodoApp component', async () => {
    render(<TodoApp />);
    const input = screen.getByTestId('todo-input');
    const submit = screen.getByTestId('todo-submit');
    const { title, completed, id } = todos[0];
    expect(screen.getByTestId(`todo-item-${id}`)).toBeInTheDocument();
    expect(screen.getByText(`${title}: ${completed}`)).toBeInTheDocument();
    const textNewTask = 'newTask';
    await userEvent.type(input, textNewTask);
    await userEvent.click(submit);
    await waitFor(() => {
      expect(screen.getByText(`${textNewTask}: false`)).toBeInTheDocument();
    });
  });
});
