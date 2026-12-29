// src/features/playback/hooks/useHistory.js
import { useLoaderResource } from '@/hooks/useLoaderResource';
import { useQueryFilters } from '@/hooks/useQueryFilters';

const NO_FILTERS = {};

/** Historial del perfil activo: página que cargó historyLoader y número de página de la URL. */
export const useHistory = () => {
  const { data } = useLoaderResource();
  const { pageNumber, setPageNumber } = useQueryFilters(NO_FILTERS);
  const { items = [], totalCount = 0, totalPages = 0 } = data ?? {};

  return { items, page: { pageNumber, totalCount, totalPages }, setPageNumber };
};
