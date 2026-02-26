import { useState, useEffect } from 'react';

export const useFetch = (url: string, options?: RequestInit) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const stopped = new AbortController();
    const cleanFetch = () => {
      stopped.abort();
    };
    const fetchData = async () => {
      try {
        const request = await fetch(url, { ...options, signal: stopped.signal });
        if (request.ok) {
          setData(await request.json());
          setLoading(false);
          setError(null);
        }
      } catch (e) {
        setLoading(false);
        setError(e as Error);
        setData(null);
      }
    };
    fetchData();
    return () => {
      cleanFetch();
    };
  }, [url]);

  return [data, loading, error] as const;
};
