// src/features/playback/utils/playbackOptions.js
import { MEDIA_ASSET_TYPE, MEDIA_QUALITY_LABELS } from '@/constants/catalog';

const languageName = (code) => {
  try {
    const name = new Intl.DisplayNames('es', { type: 'language' }).of(code);
    return name.charAt(0).toUpperCase() + name.slice(1);
  } catch {
    // El idioma se cargó a mano y puede no ser un código válido.
    return code;
  }
};

const ofType = (assets, type) => assets.filter(({ assetType }) => assetType === type);

const toOptions = (assets, labelOf) => Object.fromEntries(assets.map((asset) => [asset.id, labelOf(asset)]));

/** Videos que incluye el plan, de menor a mayor calidad: así los ordena la API. */
export const videosOf = (assets) => ofType(assets, MEDIA_ASSET_TYPE.VIDEO);

export const subtitlesOf = (assets) => ofType(assets, MEDIA_ASSET_TYPE.SUBTITLE);

/** La mejor calidad, en el idioma del perfil si lo hay. */
export const defaultVideo = (videos, language) => {
  const preferred = videos.filter((video) => video.language === language);
  return (preferred.length > 0 ? preferred : videos).at(-1) ?? null;
};

/** Opciones de calidad: id -> texto. Nombra el idioma solo cuando hay más de uno. */
export const qualityOptions = (videos) => {
  const severalLanguages = new Set(videos.map(({ language }) => language)).size > 1;

  return toOptions(videos, ({ quality, language }) =>
    [MEDIA_QUALITY_LABELS[quality], severalLanguages && language && languageName(language)].filter(Boolean).join(' · ')
  );
};

export const subtitleOptions = (subtitles) => toOptions(subtitles, ({ language }) => languageName(language));
