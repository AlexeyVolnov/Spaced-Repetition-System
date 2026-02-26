import { screen, render } from '@testing-library/react';
import { describe, test } from '@jest/globals';
import { userEvent } from '@testing-library/user-event';
import { Counter } from './ui/Counter';

describe('тест счетчика', () => {
  const defaultProps = {
    initialValue: 2,
    step: 5,
  };
  const renderCounter = (props = {}) => {
    const merged = { ...defaultProps, ...props };
    const onChange = jest.fn();
    render(<Counter onCountChange={onChange} {...merged} />);
    return {
      onChange,
      merged,
      increment: screen.getByRole('button', { name: `+${merged.step}` }),
      decrement: screen.getByRole('button', { name: `-${merged.step}` }),
      reset: screen.getByRole('button', { name: 'Сброс' }),
      getCounter: (value = merged.initialValue) => screen.getByText(`Счетчик: ${value}`),
    };
  };

  describe('тесты с дефолтными Props', () => {
    test('счетчик корректно отображается', () => {
      const { decrement, increment, getCounter, reset } = renderCounter();
      expect(decrement).toBeInTheDocument();
      expect(increment).toBeInTheDocument();
      expect(getCounter()).toBeInTheDocument();
      expect(reset).toBeInTheDocument();
    });

    test('увеличение', async () => {
      const { onChange, getCounter, merged, increment } = renderCounter();
      await userEvent.click(increment);
      const incrementCount = merged.initialValue + merged.step;
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith(incrementCount);
      expect(getCounter(incrementCount)).toBeInTheDocument();
    });

    test('уменьшение', async () => {
      const { onChange, decrement, merged, getCounter } = renderCounter();
      await userEvent.click(decrement);
      const decrementCount = merged.initialValue - merged.step;
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith(decrementCount);
      expect(getCounter(decrementCount)).toBeInTheDocument();
    });

    test('шаг работает в обе стороны', async () => {
      const { increment, decrement, getCounter } = renderCounter();
      await userEvent.click(increment);
      await userEvent.click(increment);
      await userEvent.click(decrement);
      await userEvent.click(decrement);
      expect(getCounter()).toBeInTheDocument();
    });

    test('сброс', async () => {
      const { increment, reset, getCounter } = renderCounter();
      await userEvent.click(increment);
      await userEvent.click(increment);
      await userEvent.click(increment);
      await userEvent.click(reset);
      expect(getCounter()).toBeInTheDocument();
    });
  });
});
