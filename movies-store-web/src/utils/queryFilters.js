// src/utils/queryFilters.js

/**
 * Lee de la URL los filtros de un listado. Solo toma los nombres de defaults y usa su valor si falta.
 * La comparten los loaders (con request.url) y useQueryFilters, para que ambos vean lo mismo.
 * @param {URLSearchParams} searchParams
 * @param {Record<string, string>} defaults
 * @returns {{ filters: Record<string, string>, pageNumber: number }}
 */
export const readQueryFilters = (searchParams, defaults = {}) => {
  const filters = Object.fromEntries(
    Object.entries(defaults).map(([name, value]) => [name, searchParams.get(name) ?? value])
  );
  const page = Number(searchParams.get('page'));

  return { filters, pageNumber: Number.isInteger(page) && page > 0 ? page : 1 };
};

// Versión para loaders: readRequestFilters(request, { search: '' }).
export const readRequestFilters = (request, defaults) =>
  readQueryFilters(new URL(request.url).searchParams, defaults);
