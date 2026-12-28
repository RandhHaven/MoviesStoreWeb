// src/hooks/usePopover.js
import { useCallback, useEffect, useRef, useState } from 'react';
import { useEscapeKey } from './useEscapeKey';

/**
 * Panel que se abre desde un botón. Se cierra con Escape o al pulsar fuera del contenedor.
 * @returns {{ open: boolean, toggle: () => void, close: () => void, containerRef: object }}
 *   containerRef: elemento que incluye el botón y el panel
 */
export const usePopover = () => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const toggle = useCallback(() => setOpen((current) => !current), []);
  const close = useCallback(() => setOpen(false), []);
  useEscapeKey(open ? close : null);

  useEffect(() => {
    if (!open) return undefined;
    const handlePointerDown = ({ target }) => {
      if (!containerRef.current?.contains(target)) close();
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open, close]);

  return { open, toggle, close, containerRef };
};
