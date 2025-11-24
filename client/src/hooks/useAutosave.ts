import { useEffect, useRef } from 'react';

export const useAutosave = (callback: () => void, delay = 2000) => {
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    timeoutRef.current = setInterval(callback, delay);
    return () => {
      if (timeoutRef.current) clearInterval(timeoutRef.current);
    };
  }, [callback, delay]);
};
