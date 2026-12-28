// src/hooks/useEscapeKey.js
import { useEffect, useRef } from 'react';

/**
 * Ejecuta el callback más reciente al pulsar Escape.
 * @param {(() => void) | null} callback null para ignorar la tecla
 */
export const useEscapeKey = (callback) => {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') callbackRef.current?.();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);
};
