import { renderHook, act, test } from '../imports';
import useToggle from '@/shared/ui/return/hooks/useToggle';

test('useToggle', () => {
  const { result } = renderHook(() => useToggle(true));
  const [value, setValue] = result.current;
  expect(value).toBe(true);
  expect(setValue).toBeInstanceOf(Function);
  act(() => {
    setValue();
  });
  expect(result.current[0]).toBe(false);
});
