// src/hooks/useDebouncedValue.js
import { useEffect, useState } from 'react';

// Devuelve el valor cuando deja de cambiar durante `delay` ms (por ejemplo, al escribir en un buscador).
export const useDebouncedValue = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};
