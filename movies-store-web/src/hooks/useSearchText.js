// src/hooks/useSearchText.js
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Texto de un buscador cuyo valor vive en la URL: se escribe al instante y se aplica al dejar de escribir.
 * Si el valor cambia desde afuera (botón Atrás, limpiar filtros), el texto lo sigue.
 * @param {string} value valor aplicado
 * @param {(value: string) => void} onApply
 */
export const useSearchText = (value, onApply, delay = 400) => {
  const [text, setText] = useState(value);
  const applied = useRef(value);
  const timer = useRef(null);
  const latestOnApply = useRef(onApply);

  useEffect(() => {
    latestOnApply.current = onApply;
  }, [onApply]);

  useEffect(() => {
    if (value === applied.current) return;
    clearTimeout(timer.current);
    applied.current = value;
    setText(value);
  }, [value]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleChange = useCallback(
    ({ target }) => {
      const next = target.value;
      setText(next);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        const search = next.trim();
        if (search === applied.current) return;
        applied.current = search;
        latestOnApply.current(search);
      }, delay);
    },
    [delay]
  );

  return { text, handleChange };
};
