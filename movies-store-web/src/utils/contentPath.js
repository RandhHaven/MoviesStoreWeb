// src/utils/contentPath.js
import { CONTENT_TYPE } from '@/constants/catalog';

/** Ruta del detalle de una película o serie. */
export const contentPath = (contentType, id) =>
  `/${contentType === CONTENT_TYPE.SERIES ? 'series' : 'movies'}/${encodeURIComponent(id)}`;
