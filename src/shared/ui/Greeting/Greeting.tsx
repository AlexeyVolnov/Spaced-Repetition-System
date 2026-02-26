import type { FC } from 'react';

interface IGreetingProps {
  name: string;
}

const Greeting: FC<IGreetingProps> = ({ name }) => {
  return <h1>Привет, {name}</h1>;
};

export default Greeting;
