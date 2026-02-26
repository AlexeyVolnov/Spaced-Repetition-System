import { describe, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import { mockUsers } from '@/shared/api/mocks/handlers';
import { UserGreeting } from './UserGreating';
import { server } from '@/shared/api/mocks/server';

describe('UserGreating', () => {
  const { id, name, email } = mockUsers[0];
  test('renders loading', () => {
    render(<UserGreeting userId={id} />);
    expect(screen.getByText('Загрузка...')).toBeInTheDocument();
  });
  test('loading success', async () => {
    render(<UserGreeting userId={id} />);
    await waitFor(() => {
      expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
      expect(screen.queryByTestId('error')).not.toBeInTheDocument();
      expect(screen.getByTestId('greeting')).toBeInTheDocument();
      expect(screen.getByText(`Привет, ${name}!`)).toBeInTheDocument();
      expect(screen.getByText(`Email: ${email}`)).toBeInTheDocument();
    });
  });
  test('loading error', async () => {
    const ERROR_MESSAGE = 'Ошибка 500';
    server.use(
      rest.get('/api/users/88', (req, res, ctx) =>
        res(ctx.status(500), ctx.json({ message: ERROR_MESSAGE }))
      )
    );
    render(<UserGreeting userId={88} />);
    await waitFor(() => {
      expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
      expect(screen.queryByTestId('greeting')).not.toBeInTheDocument();
      expect(screen.getByTestId('error')).toBeInTheDocument();
      expect(screen.getByText(`Ошибка: ${ERROR_MESSAGE}`)).toBeInTheDocument();
    });
  });
});
