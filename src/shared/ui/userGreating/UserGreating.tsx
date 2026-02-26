// src/features/user/UserGreeting.tsx
import { FC, useEffect, useState } from 'react';

interface IUser {
  id: number;
  name: string;
  email: string;
}

interface IUserGreetingProps {
  userId: number;
}

export const UserGreeting: FC<IUserGreetingProps> = ({ userId }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/users/${userId}`);
        if (!res.ok) throw new Error(`Ошибка ${res.status}`);
        const data = await res.json();
        setUser(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Неизвестная ошибка');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [userId]);

  if (loading) return <div data-testid="loader">Загрузка...</div>;
  if (error) return <div data-testid="error">Ошибка: {error}</div>;
  if (!user) return null;

  return (
    <div data-testid="greeting">
      <h3>Привет, {user.name}!</h3>
      <p>Email: {user.email}</p>
    </div>
  );
};
