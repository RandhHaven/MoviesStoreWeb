// src/utils/watchPath.js

export const watchMoviePath = (movieId) => `/watch/movies/${encodeURIComponent(movieId)}`;

export const watchEpisodePath = (episodeId) => `/watch/episodes/${encodeURIComponent(episodeId)}`;
