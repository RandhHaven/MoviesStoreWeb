// src/features/playback/hooks/useVideoPlayer.js
import { useCallback, useRef, useState } from 'react';

const INITIAL_STATE = { playing: false, loading: true, failed: false, muted: false, duration: 0 };

/**
 * Estado y órdenes de un <video>.
 * @param {{ startAt?: number, progress: { start: Function, track: Function, save: Function } }} options
 *   startAt: segundo desde donde retomar. progress: useSaveProgress
 */
export const useVideoPlayer = ({ startAt = 0, progress }) => {
  const videoRef = useRef(null);
  // Al cambiar de archivo el <video> vuelve a cero: se recuerda dónde estaba y si se estaba reproduciendo.
  const position = useRef(startAt);
  const shouldPlay = useRef(true);
  const [state, setState] = useState({ ...INITIAL_STATE, currentTime: startAt });
  const patch = useCallback((change) => setState((current) => ({ ...current, ...change })), []);

  const play = useCallback(() => {
    shouldPlay.current = true;
    videoRef.current.play().catch((error) => {
      // El navegador no deja empezar solo (se entró por la URL): queda en pausa a la espera del usuario.
      if (error.name !== 'NotAllowedError') return;
      shouldPlay.current = false;
      patch({ playing: false, loading: false });
    });
  }, [patch]);

  const toggle = useCallback(() => {
    if (videoRef.current.paused) {
      play();
    } else {
      shouldPlay.current = false;
      videoRef.current.pause();
    }
  }, [play]);

  const seek = useCallback(
    (seconds) => {
      position.current = seconds;
      if (videoRef.current.readyState > 0) videoRef.current.currentTime = seconds;
      patch({ currentTime: seconds });
    },
    [patch]
  );

  const toggleMuted = useCallback(() => {
    videoRef.current.muted = !videoRef.current.muted;
  }, []);

  /** Antes de cambiar de archivo: onLoadedMetadata retoma en la misma posición. */
  const expectSource = useCallback(() => patch({ loading: true, failed: false }), [patch]);

  const retry = useCallback(() => {
    shouldPlay.current = true;
    expectSource();
    videoRef.current.load();
  }, [expectSource]);

  const events = {
    onLoadedMetadata: ({ currentTarget: video }) => {
      patch({ duration: Number.isFinite(video.duration) ? video.duration : 0 });
      if (position.current > 0 && position.current < video.duration) video.currentTime = position.current;
      if (shouldPlay.current) play();
    },
    onTimeUpdate: ({ currentTarget: video }) => {
      // Mientras carga otro archivo la posición es 0 y no vale.
      if (video.readyState === 0) return;
      position.current = video.currentTime;
      patch({ currentTime: video.currentTime });
      progress.track(video);
    },
    onDurationChange: ({ currentTarget: video }) => {
      if (Number.isFinite(video.duration)) patch({ duration: video.duration });
    },
    onPlay: () => {
      shouldPlay.current = true;
      progress.start();
      patch({ playing: true });
    },
    onPause: () => {
      shouldPlay.current = false;
      progress.save();
      patch({ playing: false });
    },
    onWaiting: () => patch({ loading: true }),
    onCanPlay: () => patch({ loading: false }),
    onPlaying: () => patch({ loading: false }),
    onVolumeChange: ({ currentTarget: video }) => patch({ muted: video.muted }),
    onError: () => patch({ playing: false, loading: false, failed: true }),
  };

  return { videoRef, state, events, toggle, seek, toggleMuted, expectSource, retry };
};
