import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, test } from '@jest/globals';
import TodoList from './ui/TodoList';

describe('TodoList', () => {
  const defaultProps = {
    initialTodos: [],
    onAdd: jest.fn(),
    onDelete: jest.fn(),
    onToggle: jest.fn(),
  };
  const renderTodoList = (props = {}) => {
    const merged = { ...defaultProps, ...props };
    render(<TodoList {...merged} />);
    return {
      merged,
      todoList: screen.getByTestId('todo-list'),
      todoInput: screen.getByTestId('todo-input'),
      addTodo: screen.getByTestId('add-button'),
      emptyMessage: screen.queryByTestId('empty-message'),
      todoListItems: screen.getByTestId('todo-list-items'),
      getTodo: (todoId: number) => ({
        todoLi: screen.getByTestId(`todo-${todoId}`),
        todoCheckBox: screen.getByTestId(`todo-checkbox-${todoId}`),
        todoText: screen.getByTestId(`todo-text-${todoId}`),
        todoDeleteBtn: screen.getByTestId(`todo-delete-${todoId}`),
      }),
    };
  };
  test('отображает пустой список', () => {
    const { todoList, todoInput, addTodo, emptyMessage } = renderTodoList();
    [todoList, todoInput, addTodo, emptyMessage].forEach((el) => expect(el).toBeInTheDocument());
  });
  test('добавляет новую задачу', async () => {
    const newTodoId = 1;
    jest.spyOn(Date, 'now').mockReturnValue(newTodoId);
    const { todoInput, addTodo, getTodo } = renderTodoList();
    await userEvent.type(todoInput, 'помыть посуду');
    await userEvent.click(addTodo);
    const { todoText } = getTodo(newTodoId);
    expect(screen.getByText('помыть посуду')).toBeInTheDocument();
    expect(todoText).toBeInTheDocument();
    expect(todoInput).toHaveValue('');
    expect(screen.queryByText('Нет задач')).not.toBeInTheDocument();
  });
  test('вызывает onAdd, onToggle, onDelete ', async () => {
    const newTodoId = 2;
    const newTodoMessage = 'забрать посылку';
    jest.spyOn(Date, 'now').mockReturnValue(newTodoId);
    const { merged, addTodo, todoInput, getTodo } = renderTodoList();
    await userEvent.type(todoInput, newTodoMessage);
    await userEvent.click(addTodo);
    expect(merged.onAdd).toHaveBeenCalledTimes(1);
    expect(merged.onAdd).toHaveBeenCalledWith(newTodoMessage);
    const { todoCheckBox, todoDeleteBtn } = getTodo(newTodoId);
    await userEvent.click(todoCheckBox);
    expect(merged.onToggle).toHaveBeenCalledTimes(1);
    expect(merged.onToggle).toHaveBeenCalledWith(newTodoId);
    await userEvent.click(todoDeleteBtn);
    expect(merged.onDelete).toHaveBeenCalledTimes(1);
    expect(merged.onDelete).toHaveBeenCalledWith(newTodoId);
    expect(screen.queryByTestId(`todo-${newTodoId}`)).not.toBeInTheDocument();
  });
  test('переключает состояние задачи', async () => {
    const newTodoId = 3;
    const newTodoMessage = 'полить огород';
    jest.spyOn(Date, 'now').mockReturnValue(newTodoId);
    const { addTodo, todoInput, getTodo } = renderTodoList();
    await userEvent.type(todoInput, newTodoMessage);
    await userEvent.click(addTodo);
    const { todoCheckBox, todoText } = getTodo(newTodoId);
    await userEvent.click(todoCheckBox);
    expect(todoCheckBox).toBeChecked();
    expect(todoText).toHaveStyle({ textDecoration: 'line-through' });
    await userEvent.click(todoCheckBox);
    expect(todoText).not.toHaveStyle({ textDecoration: 'line-through' });
  });
  test('удаляет задачу', async () => {
    const firstTodoData = {
      id: 1,
      text: 'task1',
      completed: false,
    };
    const secondTodoData = {
      id: 2,
      text: 'task2',
      completed: false,
    };
    const initialTodos = [firstTodoData, secondTodoData];
    const { getTodo, emptyMessage } = renderTodoList({ initialTodos });
    const firstTodo = getTodo(firstTodoData.id);
    const secondTodo = getTodo(secondTodoData.id);
    expect(emptyMessage).not.toBeInTheDocument();
    expect(firstTodo.todoText).toBeInTheDocument();
    expect(secondTodo.todoText).toBeInTheDocument();
    await userEvent.click(firstTodo.todoDeleteBtn);
    expect(firstTodo.todoText).not.toBeInTheDocument();
    expect(secondTodo.todoText).toBeInTheDocument();
    await userEvent.click(secondTodo.todoDeleteBtn);
    expect(secondTodo.todoText).not.toBeInTheDocument();
    expect(screen.getByTestId('empty-message')).toBeInTheDocument();
  });
  test('не добавляет пустую задачу', async () => {
    const { todoInput, addTodo, merged } = renderTodoList();
    expect(todoInput).toHaveValue('');
    await userEvent.click(addTodo);
    expect(merged.onAdd).not.toHaveBeenCalled();
  });
});
