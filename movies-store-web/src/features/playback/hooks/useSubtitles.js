// src/features/playback/hooks/useSubtitles.js
import { useCallback, useEffect, useState } from 'react';
import PlaybackService from '../services/PlaybackService';

/**
 * Subtítulo elegido. El archivo se descarga aparte y se entrega como dirección local: con un <track> de otro
 * sitio habría que pedir también el video con CORS, y sin ese permiso no se reproduciría.
 * @param {object[]} subtitles MediaAssetDto de tipo subtítulo
 */
export const useSubtitles = (subtitles) => {
  const [selectedId, setSelectedId] = useState('');
  const [trackUrl, setTrackUrl] = useState('');
  const [failed, setFailed] = useState(false);
  const selected = subtitles.find(({ id }) => id === selectedId) ?? null;
  const fileUrl = selected?.url ?? '';

  useEffect(() => {
    if (!fileUrl) return undefined;
    const controller = new AbortController();
    let localUrl = '';

    PlaybackService.getSubtitleFile(fileUrl, controller.signal)
      .then((text) => {
        if (controller.signal.aborted) return;
        localUrl = URL.createObjectURL(new Blob([text], { type: 'text/vtt' }));
        setTrackUrl(localUrl);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setFailed(true);
        setSelectedId('');
      });

    return () => {
      controller.abort();
      if (localUrl) URL.revokeObjectURL(localUrl);
      setTrackUrl('');
    };
  }, [fileUrl]);

  const select = useCallback((id) => {
    setFailed(false);
    setSelectedId(id);
  }, []);
  const dismissError = useCallback(() => setFailed(false), []);

  return { selectedId, select, failed, dismissError, track: trackUrl ? { url: trackUrl, language: selected?.language } : null };
};
