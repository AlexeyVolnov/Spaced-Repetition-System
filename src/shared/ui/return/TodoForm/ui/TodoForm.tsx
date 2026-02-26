import type { FC } from 'react';
import { useState } from 'react';

interface TodoFormProps {
  onAdd: (text: string) => void;
}

const TodoForm: FC<TodoFormProps> = ({ onAdd }) => {
  const [input, setInput] = useState('');
  const buttonHandler = () => {
    if (!input || input.trim() === '') return;
    onAdd(input);
    setInput('');
  };
  return (
    <div data-testid="form">
      <input
        data-testid="todo-input"
        value={input}
        onChange={(e) => setInput(e.currentTarget.value)}
        type="text"
      />
      <button data-testid="todo-submit" onClick={buttonHandler}>
        отправить
      </button>
    </div>
  );
};

export default TodoForm;
