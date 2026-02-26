import { rest } from 'msw';
import { todos } from './mocks/mocksTodo';

export const handlers = [
  rest.get('/api/todos', (req, res, ctx) => res(ctx.delay(200), ctx.status(200), ctx.json(todos))),
  rest.post('/api/todos', async (req, res, ctx) => {
    const newTodo = {
      id: Date.now(),
      ...(await req.json()),
    };
    todos.push(newTodo);
    return res(ctx.status(200), ctx.json(newTodo));
  }),
];
