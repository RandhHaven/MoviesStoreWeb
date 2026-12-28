// src/constants/catalog.js
// Valores de los enums de MoviesStoreApi (CatalogEnums).

export const CONTENT_TYPE = {
  MOVIE: 1,
  SERIES: 2,
};

export const CONTENT_TYPE_LABELS = {
  [CONTENT_TYPE.MOVIE]: 'Película',
  [CONTENT_TYPE.SERIES]: 'Serie',
};

export const CONTENT_TYPE_PLURAL_LABELS = {
  [CONTENT_TYPE.MOVIE]: 'Películas',
  [CONTENT_TYPE.SERIES]: 'Series',
};

export const AGE_RATING = {
  ALL_AGES: 0,
  PLUS_7: 7,
  PLUS_13: 13,
  PLUS_16: 16,
  PLUS_18: 18,
};

export const AGE_RATING_LABELS = {
  [AGE_RATING.ALL_AGES]: 'ATP',
  [AGE_RATING.PLUS_7]: '+7',
  [AGE_RATING.PLUS_13]: '+13',
  [AGE_RATING.PLUS_16]: '+16',
  [AGE_RATING.PLUS_18]: '+18',
};

// Un perfil infantil no puede superar esta clasificación.
export const KIDS_MAX_AGE_RATING = AGE_RATING.PLUS_7;

export const CREDIT_ROLE = {
  ACTOR: 1,
  DIRECTOR: 2,
  WRITER: 3,
  PRODUCER: 4,
};

export const CREDIT_ROLE_LABELS = {
  [CREDIT_ROLE.ACTOR]: 'Reparto',
  [CREDIT_ROLE.DIRECTOR]: 'Dirección',
  [CREDIT_ROLE.WRITER]: 'Guion',
  [CREDIT_ROLE.PRODUCER]: 'Producción',
};

export const MEDIA_ASSET_TYPE = {
  VIDEO: 1,
  TRAILER: 2,
  SUBTITLE: 3,
  AUDIO: 4,
};

export const MEDIA_QUALITY = {
  SD: 1,
  HD: 2,
  FULL_HD: 3,
  UHD_4K: 4,
};

export const MEDIA_QUALITY_LABELS = {
  [MEDIA_QUALITY.SD]: 'SD',
  [MEDIA_QUALITY.HD]: 'HD',
  [MEDIA_QUALITY.FULL_HD]: 'Full HD',
  [MEDIA_QUALITY.UHD_4K]: '4K',
};
