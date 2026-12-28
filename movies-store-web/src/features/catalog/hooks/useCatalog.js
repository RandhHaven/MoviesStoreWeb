// src/features/catalog/hooks/useCatalog.js
import { useMemo } from 'react';
import { useLoaderResource } from '@/hooks/useLoaderResource';
import { useQueryFilters } from '@/hooks/useQueryFilters';
import { useSearchText } from '@/hooks/useSearchText';
import { CATALOG_FILTERS } from '../utils/catalogFilters';

const NONE = [];

/** Estado del catálogo: contenidos que cargó catalogLoader y filtros y página de la URL. */
export const useCatalog = () => {
  const { data } = useLoaderResource();
  const { filters, pageNumber, setFilter, setPageNumber, clearFilters } = useQueryFilters(CATALOG_FILTERS);
  const search = useSearchText(filters.search, (value) => setFilter('search', value));
  const { contents = NONE, genres = NONE, hiddenCount = 0, totalCount = 0, totalPages = 0 } = data ?? {};
  const genreOptions = useMemo(() => Object.fromEntries(genres.map(({ id, name }) => [id, name])), [genres]);

  return {
    contents,
    hiddenCount,
    page: { pageNumber, totalPages, totalCount },
    setPageNumber,
    hasFilters: Object.keys(CATALOG_FILTERS).some((name) => filters[name] !== CATALOG_FILTERS[name]),
    clearFilters,
    filterProps: {
      search: search.text,
      type: filters.type,
      genreId: filters.genreId,
      genreOptions,
      onSearchChange: search.handleChange,
      onTypeChange: (type) => setFilter('type', type),
      onGenreChange: ({ target }) => setFilter('genreId', target.value),
    },
  };
};
