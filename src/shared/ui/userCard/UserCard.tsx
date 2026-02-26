import type { FC } from 'react';

interface IUserCardProps {
  name: string;
  age: number;
  isAdmin: boolean;
}

const UserCard: FC<IUserCardProps> = ({ name, age, isAdmin }) => {
  return (
    <div data-testid="user-card">
      <h2>Имя: {name}</h2>
      <p>Возраст: {age}</p>
      {isAdmin && <span role="status">Администратор</span>}
      <button>Редактировать</button>
    </div>
  );
};

export default UserCard;
