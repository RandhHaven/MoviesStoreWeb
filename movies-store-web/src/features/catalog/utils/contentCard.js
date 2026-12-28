// src/features/catalog/utils/contentCard.js
import { contentPath } from '@/utils/contentPath';

/** ContentSummaryDto -> props de ContentCard. Solo el administrador recibe títulos sin publicar. */
export const toContentCard = ({ id, contentType, title, posterUrl, releaseYear, ageRating, published }) => ({
  id,
  to: contentPath(contentType, id),
  title,
  posterUrl,
  ageRating,
  caption: String(releaseYear),
  badge: published ? '' : 'Sin publicar',
});
