// src/features/playback/utils/progressCard.js
import { contentPath } from '@/utils/contentPath';

const percentOf = ({ positionSeconds, durationSeconds }) =>
  durationSeconds > 0 ? Math.min(100, Math.round((positionSeconds / durationSeconds) * 100)) : 0;

/** WatchProgressDto -> props de ContentCard. Lleva al detalle hasta que exista el reproductor (W6). */
export const toProgressCard = (progress) => ({
  id: progress.contentId,
  to: contentPath(progress.contentType, progress.contentId),
  title: progress.title,
  posterUrl: progress.posterUrl,
  caption: progress.episodeId ? `T${progress.seasonNumber}:E${progress.episodeNumber}` : '',
  progress: percentOf(progress),
});
