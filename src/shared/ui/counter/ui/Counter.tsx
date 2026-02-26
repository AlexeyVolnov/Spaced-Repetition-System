import type { FC } from 'react';
import { useState } from 'react';

interface ICounterProps {
  initialValue?: number;
  step?: number;
  onCountChange?: (count: number) => void;
}

export const Counter: FC<ICounterProps> = ({ initialValue = 0, step = 1, onCountChange }) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => {
    const newCount = count + step;
    setCount(newCount);
    onCountChange?.(newCount);
  };

  const decrement = () => {
    const newCount = count - step;
    setCount(newCount);
    onCountChange?.(newCount);
  };

  const reset = () => {
    setCount(initialValue);
    onCountChange?.(initialValue);
  };

  return (
    <div data-testid="counter">
      <h3>Счетчик: {count}</h3>
      <div
        style={{
          display: 'flex',
          gap: '10px',
        }}
      >
        <button onClick={decrement}>-{step}</button>
        <button onClick={increment}>+{step}</button>
        <button onClick={reset}>Сброс</button>
      </div>
    </div>
  );
};
