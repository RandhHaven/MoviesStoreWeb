// src/hooks/useQueryFilters.js
import { useCallback, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { readQueryFilters } from '@/utils/queryFilters';

/**
 * Filtros y página de un listado guardados en la URL: cambiarlos vuelve a ejecutar el loader.
 * @param {Record<string, string>} defaults nombre y valor por defecto de cada filtro; constante fuera del componente
 */
export const useQueryFilters = (defaults) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { filters, pageNumber } = readQueryFilters(searchParams, defaults);

  // La URL cambia recién cuando termina el loader. Otro cambio en ese lapso parte de lo último pedido,
  // para no perder el anterior.
  const requested = useRef(searchParams);
  useEffect(() => {
    requested.current = searchParams;
  }, [searchParams]);

  const update = useCallback(
    (change, options) => {
      const next = new URLSearchParams(requested.current);
      change(next);
      requested.current = next;
      setSearchParams(next, options);
    },
    [setSearchParams]
  );

  // Un filtro nuevo vuelve a la primera página. El valor por defecto no se escribe en la URL.
  // replace: escribir en un buscador no llena el historial.
  const setFilter = useCallback(
    (name, value) =>
      update(
        (next) => {
          if (value === defaults[name]) next.delete(name);
          else next.set(name, value);
          next.delete('page');
        },
        { replace: true }
      ),
    [defaults, update]
  );

  const setPageNumber = useCallback(
    (page) =>
      update((next) => {
        if (page > 1) next.set('page', page);
        else next.delete('page');
      }),
    [update]
  );

  const clearFilters = useCallback(
    () => update((next) => [...Object.keys(defaults), 'page'].forEach((name) => next.delete(name)), { replace: true }),
    [defaults, update]
  );

  return { filters, pageNumber, setFilter, setPageNumber, clearFilters };
};
