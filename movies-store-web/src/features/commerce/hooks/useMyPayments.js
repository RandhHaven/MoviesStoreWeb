// src/features/commerce/hooks/useMyPayments.js
import { useLoaderResource } from '@/hooks/useLoaderResource';
import { useQueryFilters } from '@/hooks/useQueryFilters';

const NO_FILTERS = {};

/** Pagos de la cuenta: página que cargó myPaymentsLoader y número de página de la URL. */
export const useMyPayments = () => {
  const { data } = useLoaderResource();
  const { pageNumber, setPageNumber } = useQueryFilters(NO_FILTERS);
  const { items = [], totalCount = 0, totalPages = 0 } = data ?? {};

  return { payments: items, page: { pageNumber, totalCount, totalPages }, setPageNumber };
};
