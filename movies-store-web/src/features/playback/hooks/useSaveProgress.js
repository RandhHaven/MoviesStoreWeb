// src/features/playback/hooks/useSaveProgress.js
import { useCallback, useEffect, useRef } from 'react';
import WatchProgressService from '../services/WatchProgressService';

const SAVE_INTERVAL_MS = 15000;

/** Posición y duración en segundos enteros, o null si todavía no se sabe cuánto dura. */
const readProgress = ({ currentTime, duration }) => {
  if (!Number.isFinite(duration) || duration <= 0) return null;
  const durationSeconds = Math.max(1, Math.round(duration));
  // La API rechaza una posición mayor que la duración.
  return { positionSeconds: Math.min(Math.round(currentTime), durationSeconds), durationSeconds };
};

/**
 * Guarda el avance cada 15 segundos de reproducción, al pausar y al salir. Antes de reproducir no guarda nada:
 * abrir y cerrar un título ya visto no debe marcarlo como empezado.
 * @param {string} profileId
 * @param {{ contentId: string, episodeId: string | null }} playback
 */
export const useSaveProgress = (profileId, { contentId, episodeId }) => {
  const started = useRef(false);
  const pending = useRef(null);
  const lastSave = useRef(0);

  const save = useCallback(
    (options) => {
      const progress = pending.current;
      if (!progress) return;
      pending.current = null;
      lastSave.current = performance.now();
      const owner = episodeId ? { episodeId } : { contentId };
      // Un fallo no interrumpe el video: el próximo guardado lleva la posición más nueva.
      WatchProgressService.updateProgress(profileId, { ...owner, ...progress }, options).catch(() => {});
    },
    [profileId, contentId, episodeId]
  );

  const start = useCallback(() => {
    started.current = true;
    lastSave.current = performance.now();
  }, []);

  const track = useCallback(
    (video) => {
      const progress = started.current ? readProgress(video) : null;
      if (!progress) return;
      pending.current = progress;
      if (performance.now() - lastSave.current >= SAVE_INTERVAL_MS) save();
    },
    [save]
  );

  // keepalive: la petición termina aunque se cierre la pestaña.
  useEffect(() => {
    const saveOnExit = () => save({ keepalive: true });
    window.addEventListener('pagehide', saveOnExit);
    return () => {
      window.removeEventListener('pagehide', saveOnExit);
      saveOnExit();
    };
  }, [save]);

  return { start, track, save };
};
