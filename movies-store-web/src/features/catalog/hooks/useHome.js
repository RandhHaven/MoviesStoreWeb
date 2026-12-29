// src/features/catalog/hooks/useHome.js
import { useLoaderResource } from '@/hooks/useLoaderResource';

const NONE = [];

// Filas de Inicio, cargadas por homeLoader. El administrador no tiene Seguir viendo ni Mi lista.
export const useHome = () => {
  const { data } = useLoaderResource();
  const { movies = NONE, series = NONE, continueWatching = NONE, watchlist = NONE, needsSubscription = false } = data ?? {};
  const isEmpty = [movies, series, continueWatching, watchlist].every((row) => row.length === 0);

  return { movies, series, continueWatching, watchlist, needsSubscription, isEmpty };
};
