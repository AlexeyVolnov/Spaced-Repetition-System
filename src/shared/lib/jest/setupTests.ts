import 'whatwg-fetch';
import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';
import { server } from '@/shared/api/mocks/server';
// Мок для matchMedia (нужен для некоторых компонентов)
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

Object.assign(global, { TextDecoder, TextEncoder });

// Включаем MSW перед всеми тестами
beforeAll(() => server.listen());

// Сбрасываем обработчики после каждого теста
afterEach(() => server.resetHandlers());

// Выключаем MSW после всех тестов
afterAll(() => server.close());
