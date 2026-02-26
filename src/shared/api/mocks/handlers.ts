// src/shared/api/mocks/handlers.ts
import { rest } from 'msw';

// Тип пользователя (для примера)
interface IUserMock {
  id: number;
  name: string;
  email: string;
}

// Мок-данные
// eslint-disable-next-line import/no-mutable-exports
let mockUsers: IUserMock[] = [
  { id: 1, name: 'Иван Иванов', email: 'ivan@example.com' },
  { id: 2, name: 'Петр Петров', email: 'petr@example.com' },
  { id: 3, name: 'Мария Смирнова', email: 'maria@example.com' },
];

const handlers = [
  rest.get('api/users', (req, res, ctx) => {
    return res(ctx.delay(200), ctx.status(200), ctx.json(mockUsers));
  }),
  rest.get('api/users/:id', (req, res, ctx) => {
    const user = mockUsers.find((user) => user.id === Number(req.params.id));
    if (!user) {
      return res(ctx.status(400), ctx.json([]));
    }
    return res(ctx.status(200), ctx.json(user));
  }),
  rest.post('api/users', async (req, res, ctx) => {
    const newUser = {
      id: Date.now(),
      ...(await req.json()),
    };
    mockUsers.push(newUser);
    return res(ctx.status(200), ctx.json(newUser));
  }),
  rest.delete('api/users/:id', (req, res, ctx) => {
    const mockUserLength = mockUsers.length;
    let deleteUser = null;
    mockUsers = mockUsers.filter((user) => {
      if (user.id === Number(req.params.id)) {
        deleteUser = user;
        return false;
      }
      return true;
    });
    if (mockUserLength !== mockUsers.length) {
      return res(ctx.status(200), ctx.json(deleteUser));
    }
    return res(ctx.status(404), ctx.json([]));
  }),
];

export { handlers, mockUsers, IUserMock };
