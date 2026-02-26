import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Создаем сервер для Node.js (используется в Jest)
export const server = setupServer(...handlers);
