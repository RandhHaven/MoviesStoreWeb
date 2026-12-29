// src/features/playback/utils/progressCard.js
import { contentPath } from '@/utils/contentPath';

const percentOf = ({ positionSeconds, durationSeconds }) =>
  durationSeconds > 0 ? Math.min(100, Math.round((positionSeconds / durationSeconds) * 100)) : 0;

const episodeCode = ({ episodeId, seasonNumber, episodeNumber }) =>
  episodeId ? `T${seasonNumber}:E${episodeNumber}` : '';

/** WatchProgressDto -> props de ContentCard. Lleva al detalle hasta que exista el reproductor (W6). */
export const toProgressCard = (progress) => ({
  id: progress.contentId,
  to: contentPath(progress.contentType, progress.contentId),
  title: progress.title,
  posterUrl: progress.posterUrl,
  caption: episodeCode(progress),
  progress: percentOf(progress),
});

/** WatchProgressDto -> fila del historial. Una serie aparece una vez por episodio: de ahí el id. */
export const toHistoryItem = (progress) => ({
  id: progress.episodeId ?? progress.contentId,
  to: contentPath(progress.contentType, progress.contentId),
  title: progress.title,
  posterUrl: progress.posterUrl,
  episode: [episodeCode(progress), progress.episodeTitle].filter(Boolean).join(' '),
  completed: progress.completed,
  progress: percentOf(progress),
  watchedAt: progress.lastWatchedAt,
});
