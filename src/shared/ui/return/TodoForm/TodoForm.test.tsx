import { render, screen, userEvent, test, describe } from '../imports';
import TodoForm from './ui/TodoForm';

describe('TodoForm', () => {
  const setup = () => {
    const onAdd = jest.fn();
    render(<TodoForm onAdd={onAdd} />);

    const form = screen.getByTestId('form');
    const input = screen.getByTestId('todo-input');
    const submit = screen.getByTestId('todo-submit');

    return { onAdd, input, submit, form };
  };
  test('render', () => {
    const { submit, input, form } = setup();
    expect(form).toBeInTheDocument();
    expect(input).toBeInTheDocument();
    expect(submit).toBeInTheDocument();
  });
  test('submit form is empty input', async () => {
    const text = ' ';
    const { submit, input, onAdd } = setup();
    await userEvent.type(input, text);
    expect(input).toHaveValue(text);
    await userEvent.click(submit);
    expect(onAdd).toHaveBeenCalledTimes(0);
  });
  test('adds task and clears input after submit', async () => {
    const text = 'новая задача';
    const { submit, onAdd, input } = setup();
    await userEvent.type(input, text);
    expect(input).toHaveValue(text);
    await userEvent.click(submit);
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith(text);
    expect(input).toHaveValue('');
  });
});
