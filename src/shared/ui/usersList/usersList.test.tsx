import { describe, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import { UserList } from '@/shared/ui/usersList/userList';
import { mockUsers } from '@/shared/api/mocks/handlers';
import { server } from '@/shared/api/mocks/server';

describe('users API', () => {
  test('получает список пользователей через MSW', async () => {
    const response = await fetch('/api/users');
    const users = await response.json();
    expect(users).toHaveLength(3);
    expect(users[0]).toHaveProperty('name', 'Иван Иванов');
    expect(users[1]).toHaveProperty('email', 'petr@example.com');
  });
  test('вкл.выкл loader и отображение данных', async () => {
    render(<UserList />);
    expect(screen.getByTestId('loader')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
      expect(screen.getByTestId('user-list')).toBeInTheDocument();
      mockUsers.slice(0, 3).forEach(({ id, name, email }) => {
        expect(screen.getByTestId(`user-${id}`)).toHaveTextContent(`${name} - ${email}`);
      });
    });
  });
  test('ошибка загрузки', async () => {
    const ERROR_MESSAGE = 'Ошибка сервера';
    server.use(
      rest.get('api/users', (_, res, ctx) => {
        return res(ctx.status(500), ctx.json({ message: ERROR_MESSAGE }));
      })
    );
    render(<UserList />);
    expect(screen.getByTestId('loader')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
      expect(screen.getByTestId('error')).toHaveTextContent(`Ошибка: 500`);
      expect(screen.queryByTestId('user-list')).not.toBeInTheDocument();
    });
  });
  test('пустой список', async () => {
    server.use(rest.get('api/users', (req, res, ctx) => res(ctx.status(200), ctx.json([]))));
    render(<UserList />);
    expect(screen.getByTestId('loader')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
      expect(screen.getByTestId('user-list')).toBeInTheDocument();
      mockUsers.slice(0, 3).forEach(({ id }) => {
        expect(screen.queryByTestId(`user-${id}`)).not.toBeInTheDocument();
      });
    });
  });
});
