// src/features/playback/hooks/useIdle.js
import { useCallback, useEffect, useRef, useState } from 'react';

/** true tras un rato sin actividad. wake avisa que el usuario movió el mouse, tocó o usó el teclado. */
export const useIdle = (delay = 3000) => {
  const [idle, setIdle] = useState(false);
  const timer = useRef(null);

  const wake = useCallback(() => {
    clearTimeout(timer.current);
    setIdle(false);
    timer.current = setTimeout(() => setIdle(true), delay);
  }, [delay]);

  useEffect(() => {
    wake();
    return () => clearTimeout(timer.current);
  }, [wake]);

  return { idle, wake };
};
