import type { FC } from 'react';
import { useState, useEffect } from 'react';
import TodoForm from '@/shared/ui/return/TodoForm/ui/TodoForm';
import TodoList from '@/shared/ui/return/TodoList/ui/TodoList';
import { ITask } from '../../types';

const TodoApp: FC = () => {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const getTask = async () => {
    try {
      const response = await fetch('/api/todos');
      if (response.ok) {
        setTasks(await response.json());
      }
    } catch (e) {
      throw new Error('ошибка получения задач');
    }
  };
  const onAdd = async (text: string) => {
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: text,
          completed: false,
        }),
      });
      if (response.ok) {
        getTask();
      }
    } catch (e) {
      throw new Error('не удалось отправить задачу');
    }
  };
  useEffect(() => {
    getTask();
  }, []);
  return (
    <div>
      <TodoForm onAdd={onAdd} />
      <TodoList tasks={tasks} />
    </div>
  );
};

export default TodoApp;
