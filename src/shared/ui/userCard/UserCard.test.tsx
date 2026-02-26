import { describe, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import UserCard from './UserCard';

describe('userCard', () => {
  test('отображает информацию о пользователе', () => {
    render(<UserCard name="Вася" age={20} isAdmin={false} />);
    // TODO: найти заголовок с именем
    expect(screen.getByText('Имя: Вася')).toBeInTheDocument();
    // TODO: найти параграф с возрастом
    expect(screen.getByText('Возраст: 20')).toBeInTheDocument();
    // TODO: проверить что админа нет
    expect(screen.queryByText('Администратор')).not.toBeInTheDocument();
    // TODO: найти кнопку
    expect(screen.getByRole('button', { name: 'Редактировать' })).toBeInTheDocument();
  });

  test('отображает бейдж администратора если isAdmin=true', () => {
    render(<UserCard name="Иван" age={25} isAdmin={true} />);
    // TODO: найти спан с ролью "status"
    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});
