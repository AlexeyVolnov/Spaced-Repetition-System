import { useState } from 'react';

const useToggle = (initialValue: boolean) => {
  const [toggle, setToggle] = useState<boolean>(initialValue);
  const toggleHandler = () => {
    setToggle(!toggle);
  };
  return [toggle, toggleHandler] as const;
};

export default useToggle;
