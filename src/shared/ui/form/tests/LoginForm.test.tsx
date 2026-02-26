import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test } from '@jest/globals';
import { LoginForm } from '@/shared/ui/form/ui/LoginForm';

describe('LoginForm', () => {
  const defaultProps = {
    error: null,
    isLoading: false,
  };
  const defaultData = {
    email: 'test@email.com',
    password: '123456',
  };

  const renderLoginForm = (props = {}) => {
    const onLogin = jest.fn();
    const merged = { ...defaultProps, ...props };
    render(<LoginForm onLogin={onLogin} {...merged} />);
    return {
      merged,
      onLogin,
      loginForm: screen.getByTestId('login-form'),
      email: screen.getByLabelText('Email:'),
      password: screen.getByLabelText('Пароль:'),
      inBtn: screen.getByRole('button', { name: merged.isLoading ? 'Вход...' : 'Войти' }),
    };
  };
  test('отображение формы', () => {
    const { email, inBtn, loginForm, password } = renderLoginForm();
    expect(loginForm).toBeInTheDocument();
    expect(inBtn).toBeInTheDocument();
    expect(inBtn).toBeEnabled();
    expect(email).toBeInTheDocument();
    expect(password).toBeInTheDocument();
  });

  describe('Ввод данных', () => {
    test('Ввод email и password', async () => {
      const { email, password } = renderLoginForm();

      await userEvent.type(email, defaultData.email);
      await userEvent.type(password, defaultData.password);

      expect(email).toHaveValue(defaultData.email);
      expect(password).toHaveValue(defaultData.password);
    });
  });

  test('Отправка формы', async () => {
    const { email, onLogin, password, loginForm } = renderLoginForm();
    await userEvent.type(email, defaultData.email);
    await userEvent.type(password, defaultData.password);
    fireEvent.submit(loginForm);
    expect(onLogin).toHaveBeenCalled();
    expect(onLogin).toHaveBeenCalledTimes(1);
    expect(onLogin).toHaveBeenCalledWith(defaultData.email, defaultData.password);
  });

  test('состояние загрузки', () => {
    const { inBtn } = renderLoginForm({ isLoading: true });
    expect(inBtn).toBeInTheDocument();
    expect(inBtn).toBeDisabled();
    expect(inBtn).toHaveTextContent('Вход...');
    expect(inBtn).not.toHaveTextContent('Войти');
  });

  test('Отображение ошибки', () => {
    const { merged } = renderLoginForm({ error: 'Неверный email или пароль' });
    expect(screen.getByRole('alert')).toHaveTextContent(merged.error!);
  });
});
