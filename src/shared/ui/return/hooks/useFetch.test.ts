import { describe, renderHook, test, waitFor } from '../imports';
import { useFetch } from '@/shared/ui/return/hooks/useFetch';
import { todos } from '@/shared/ui/return/msw/mocks/mocksTodo';

describe('useFetch', () => {
  test('renderHook', async () => {
    const { result } = renderHook(() =>
      useFetch('/api/todos', {
        method: 'GET',
      })
    );
    expect(result.current[1]).toBe(true);
    await waitFor(() => {
      const [data] = result.current;
      expect(data).toStrictEqual(todos);
    });
  });
});
