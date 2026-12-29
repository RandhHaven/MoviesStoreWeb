// src/features/playback/hooks/useFullscreen.js
import { useCallback, useEffect, useRef, useState } from 'react';

/** Pantalla completa de un contenedor. En iPhone solo se puede con el propio video. */
export const useFullscreen = (videoRef) => {
  const containerRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleChange = () => setActive(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleChange);
    return () => document.removeEventListener('fullscreenchange', handleChange);
  }, []);

  const toggle = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    // El navegador puede negarla (por ejemplo, dentro de un iframe): se sigue viendo como estaba.
    else if (containerRef.current.requestFullscreen) containerRef.current.requestFullscreen().catch(() => {});
    else videoRef.current.webkitEnterFullscreen?.();
  }, [videoRef]);

  return { containerRef, active, toggle };
};
