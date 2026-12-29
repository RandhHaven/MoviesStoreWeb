// src/utils/formatTime.js

const pad = (value) => String(value).padStart(2, '0');

/** Segundos -> m:ss, o h:mm:ss desde la primera hora. */
export const formatTime = (totalSeconds) => {
  const seconds = Math.max(0, Math.floor(totalSeconds || 0));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;

  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds % 60)}` : `${minutes}:${pad(seconds % 60)}`;
};
