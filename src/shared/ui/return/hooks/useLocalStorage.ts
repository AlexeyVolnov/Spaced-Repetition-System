import { useState } from 'react';

export const useLocalStorage = <T>(key: string, defaultValue: T) => {
  const [value, setValue] = useState<T>(() => {
    const valueStorage = localStorage.getItem(key);
    if (valueStorage) return JSON.parse(valueStorage);
    return defaultValue;
  });

  const setValueHandler = (value: T) => {
    localStorage.setItem(key, JSON.stringify(value));
    setValue(value);
  };
  return [value, setValueHandler] as const;
};
