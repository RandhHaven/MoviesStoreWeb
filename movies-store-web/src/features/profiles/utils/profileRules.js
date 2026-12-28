// src/features/profiles/utils/profileRules.js
import { AGE_RATING, AGE_RATING_LABELS, KIDS_MAX_AGE_RATING } from '@/constants/catalog';

// Reglas de la API para los perfiles.
export const MAX_PROFILES_WITHOUT_SUBSCRIPTION = 1;
export const PROFILE_NAME_MAX_LENGTH = 50;
export const AVATAR_URL_MAX_LENGTH = 1000;

export const LANGUAGE_LABELS = {
  es: 'Español',
  en: 'Inglés',
  pt: 'Portugués',
};

/** Valores iniciales del formulario: los del perfil que se edita o los de uno nuevo. */
export const toProfileValues = (profile) => ({
  name: profile?.name ?? '',
  avatarUrl: profile?.avatarUrl ?? '',
  isKids: profile?.isKids ?? false,
  maxAgeRating: String(profile?.maxAgeRating ?? AGE_RATING.PLUS_18),
  language: profile?.language ?? '',
});

/** Cuerpo de la petición a partir de los valores del formulario. */
export const toProfileRequest = ({ name, avatarUrl, isKids, maxAgeRating, language }) => ({
  name: name.trim(),
  avatarUrl: avatarUrl.trim() || null,
  isKids,
  maxAgeRating: Number(maxAgeRating),
  language: language || null,
});

/** Clasificaciones que admite el perfil: uno infantil llega hasta +7. */
export const ageRatingOptions = (isKids) =>
  Object.fromEntries(
    Object.entries(AGE_RATING_LABELS).filter(([rating]) => !isKids || Number(rating) <= KIDS_MAX_AGE_RATING)
  );

const isHttpUrl = (value) => {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

/** @returns {{ name?: string, avatarUrl?: string }} errores por campo */
export const validateProfile = ({ name, avatarUrl }) => {
  const errors = {};
  if (!name.trim()) errors.name = 'Ingresa un nombre.';
  if (avatarUrl.trim() && !isHttpUrl(avatarUrl.trim()))
    errors.avatarUrl = 'Usa una dirección completa, que empiece con https://.';
  return errors;
};
