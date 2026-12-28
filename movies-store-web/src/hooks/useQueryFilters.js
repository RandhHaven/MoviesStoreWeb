// src/hooks/useQueryFilters.js
import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { readQueryFilters } from '@/utils/queryFilters';

/**
 * Filtros y página de un listado guardados en la URL: cambiarlos vuelve a ejecutar el loader.
 * @param {Record<string, string>} defaults nombre y valor por defecto de cada filtro; constante fuera del componente
 */
export const useQueryFilters = (defaults) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { filters, pageNumber } = readQueryFilters(searchParams, defaults);

  // Un filtro nuevo vuelve a la primera página. El valor por defecto no se escribe en la URL.
  // replace: escribir en un buscador no llena el historial.
  const setFilter = useCallback(
    (name, value) =>
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);
          if (value === defaults[name]) next.delete(name);
          else next.set(name, value);
          next.delete('page');
          return next;
        },
        { replace: true }
      ),
    [defaults, setSearchParams]
  );

  const setPageNumber = useCallback(
    (page) =>
      setSearchParams((current) => {
        const next = new URLSearchParams(current);
        if (page > 1) next.set('page', page);
        else next.delete('page');
        return next;
      }),
    [setSearchParams]
  );

  return { filters, pageNumber, setFilter, setPageNumber };
};
