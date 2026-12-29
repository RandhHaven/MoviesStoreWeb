// src/features/playback/utils/progressCard.js
import { contentPath } from '@/utils/contentPath';
import { watchEpisodePath, watchMoviePath } from '@/utils/watchPath';

const percentOf = ({ positionSeconds, durationSeconds }) =>
  durationSeconds > 0 ? Math.min(100, Math.round((positionSeconds / durationSeconds) * 100)) : 0;

const episodeCode = ({ episodeId, seasonNumber, episodeNumber }) =>
  episodeId ? `T${seasonNumber}:E${episodeNumber}` : '';

const watchPathOf = ({ contentId, episodeId }) =>
  episodeId ? watchEpisodePath(episodeId) : watchMoviePath(contentId);

/** WatchProgressDto -> props de ContentCard. Abre el reproductor, que retoma donde se dejó. */
export const toProgressCard = (progress) => ({
  id: progress.contentId,
  to: watchPathOf(progress),
  title: progress.title,
  posterUrl: progress.posterUrl,
  caption: episodeCode(progress),
  progress: percentOf(progress),
});

/** WatchProgressDto -> fila del historial. Una serie aparece una vez por episodio: de ahí el id. */
export const toHistoryItem = (progress) => ({
  id: progress.episodeId ?? progress.contentId,
  to: contentPath(progress.contentType, progress.contentId),
  watchTo: watchPathOf(progress),
  title: progress.title,
  posterUrl: progress.posterUrl,
  episode: [episodeCode(progress), progress.episodeTitle].filter(Boolean).join(' '),
  completed: progress.completed,
  progress: percentOf(progress),
  watchedAt: progress.lastWatchedAt,
});
