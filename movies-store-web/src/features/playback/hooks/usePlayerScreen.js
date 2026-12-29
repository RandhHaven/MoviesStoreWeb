// src/features/playback/hooks/usePlayerScreen.js
import { useCallback, useEffect, useMemo, useState } from 'react';
import { defaultVideo, qualityOptions, subtitleOptions, subtitlesOf } from '../utils/playbackOptions';
import { useFullscreen } from './useFullscreen';
import { useIdle } from './useIdle';
import { useSaveProgress } from './useSaveProgress';
import { useSubtitles } from './useSubtitles';
import { useVideoPlayer } from './useVideoPlayer';

/** Une las partes del reproductor: video, avance guardado, calidad, subtítulos y barra. */
export const usePlayerScreen = ({ playback, videos, profile }) => {
  const [video, setVideo] = useState(() => defaultVideo(videos, profile.language));
  const progress = useSaveProgress(profile.id, playback);
  const player = useVideoPlayer({ startAt: playback.resumePositionSeconds, progress });
  const subtitleAssets = useMemo(() => subtitlesOf(playback.assets), [playback.assets]);
  const subtitles = useSubtitles(subtitleAssets);
  const fullscreen = useFullscreen(player.videoRef);
  const { idle, wake } = useIdle();
  const { expectSource, toggle } = player;

  const selectVideo = useCallback(
    (id) => {
      expectSource();
      setVideo(videos.find((option) => option.id === id));
    },
    [expectSource, videos]
  );

  // La barra espaciadora pausa, salvo que el foco esté en un control que ya la usa.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== ' ' || event.target !== document.body) return;
      event.preventDefault();
      wake();
      toggle();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [toggle, wake]);

  return {
    player,
    video,
    quality: { options: qualityOptions(videos), select: selectVideo },
    subtitles: { ...subtitles, options: subtitleOptions(subtitleAssets) },
    fullscreen,
    controlsHidden: idle && player.state.playing,
    wake,
  };
};
