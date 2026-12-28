// src/features/catalog/hooks/useSeasons.js
import { useState } from 'react';
import { seasonLabel } from '../utils/contentRules';

/** Temporada elegida de una serie; al entrar, la primera que tiene episodios. */
export const useSeasons = (seasons) => {
  const [seasonId, setSeasonId] = useState(
    () => (seasons.find(({ episodes }) => episodes.length > 0) ?? seasons[0])?.id ?? ''
  );

  return {
    season: seasons.find(({ id }) => id === seasonId) ?? null,
    seasonOptions: Object.fromEntries(seasons.map((season) => [season.id, seasonLabel(season)])),
    handleSeasonChange: ({ target }) => setSeasonId(target.value),
  };
};
