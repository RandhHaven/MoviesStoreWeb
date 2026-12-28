// src/features/catalog/utils/contentRules.js
import { AGE_RATING_LABELS, MEDIA_ASSET_TYPE } from '@/constants/catalog';

/** La API no filtra el catálogo por clasificación: se compara acá. Sin perfil (administrador) se ve todo. */
export const isAvailableFor = (content, profile) => !profile || content.ageRating <= profile.maxAgeRating;

const genreNames = ({ genres }) => genres.map(({ name }) => name).join(', ');

const seriesYears = ({ releaseYear, endYear, ongoing }) => {
  if (ongoing) return `${releaseYear} – En emisión`;
  return endYear && endYear !== releaseYear ? `${releaseYear} – ${endYear}` : String(releaseYear);
};

/** Datos de la cabecera del detalle, en orden y sin vacíos. */
export const movieFacts = (movie) =>
  [movie.releaseYear, `${movie.durationMinutes} min`, AGE_RATING_LABELS[movie.ageRating], genreNames(movie)].filter(
    Boolean
  );

export const seriesFacts = (series) =>
  [seriesYears(series), AGE_RATING_LABELS[series.ageRating], genreNames(series)].filter(Boolean);

/** Dirección del tráiler, o null. Solo http(s): la dirección se cargó a mano y se usa en un enlace. */
export const trailerUrlOf = ({ trailerUrl, mediaAssets = [] }) => {
  const url = trailerUrl || mediaAssets.find((asset) => asset.active && asset.assetType === MEDIA_ASSET_TYPE.TRAILER)?.url;
  return /^https?:\/\//i.test(url ?? '') ? url : null;
};

export const seasonLabel = ({ number, title }) => (title ? `Temporada ${number}: ${title}` : `Temporada ${number}`);
