// src/hooks/useHorizontalScroll.js
import { useCallback, useEffect, useRef, useState } from 'react';

const NO_SCROLL = { canGoBack: false, canGoForward: false };

/** Fila con desplazamiento horizontal: indica si hay más hacia cada lado y avanza casi un ancho visible. */
export const useHorizontalScroll = () => {
  const ref = useRef(null);
  const [state, setState] = useState(NO_SCROLL);

  const update = useCallback(() => {
    // Al salir de la pantalla React suelta la fila antes de desconectar el observador.
    if (!ref.current) return;
    const { scrollLeft, clientWidth, scrollWidth } = ref.current;
    // Un píxel de margen: con zoom el navegador da posiciones fraccionarias.
    const next = { canGoBack: scrollLeft > 1, canGoForward: scrollLeft + clientWidth < scrollWidth - 1 };
    setState((current) =>
      current.canGoBack === next.canGoBack && current.canGoForward === next.canGoForward ? current : next
    );
  }, []);

  useEffect(() => {
    update();
    const observer = new ResizeObserver(update);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [update]);

  const scroll = (direction) =>
    ref.current.scrollBy({ left: direction * ref.current.clientWidth * 0.9, behavior: 'smooth' });

  return { ref, ...state, onScroll: update, goBack: () => scroll(-1), goForward: () => scroll(1) };
};
