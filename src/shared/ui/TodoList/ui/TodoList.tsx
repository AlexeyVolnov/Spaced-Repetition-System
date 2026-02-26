import type { FC } from 'react';
import { useState } from 'react';

interface ITodo {
  id: number;
  text: string;
  completed: boolean;
}

interface ITodoListProps {
  initialTodos?: ITodo[];
  onAdd?: (text: string) => void;
  onToggle?: (id: number) => void;
  onDelete?: (id: number) => void;
}

const TodoList: FC<ITodoListProps> = ({ initialTodos = [], onAdd, onToggle, onDelete }) => {
  const [todos, setTodos] = useState<ITodo[]>(initialTodos);
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    if (!inputValue.trim()) return;

    const newTodo: ITodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    onAdd?.(inputValue);
    setInputValue('');
  };

  const handleToggle = (id: number) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
    onToggle?.(id);
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    onDelete?.(id);
  };

  return (
    <div data-testid="todo-list">
      <h2>Todo List</h2>

      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Что нужно сделать?"
          data-testid="todo-input"
        />
        <button onClick={handleAdd} data-testid="add-button">
          Добавить
        </button>
      </div>

      {todos.length === 0 && <p data-testid="empty-message">Нет задач</p>}

      <ul data-testid="todo-list-items">
        {todos.map((todo) => (
          <li key={todo.id} data-testid={`todo-${todo.id}`}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo.id)}
              data-testid={`todo-checkbox-${todo.id}`}
            />
            <span
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                marginLeft: '8px',
              }}
              data-testid={`todo-text-${todo.id}`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => handleDelete(todo.id)}
              data-testid={`todo-delete-${todo.id}`}
              style={{ marginLeft: '8px' }}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
