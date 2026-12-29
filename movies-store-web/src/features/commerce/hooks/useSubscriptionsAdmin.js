// src/features/commerce/hooks/useSubscriptionsAdmin.js
import { useLoaderResource } from '@/hooks/useLoaderResource';
import { useQueryFilters } from '@/hooks/useQueryFilters';
import { useSearchText } from '@/hooks/useSearchText';
import { SUBSCRIPTION_FILTERS } from '../utils/adminFilters';

const NONE = [];

/** Suscripciones de todas las cuentas: página que cargó subscriptionsAdminLoader y filtros de la URL. */
export const useSubscriptionsAdmin = () => {
  const { data } = useLoaderResource();
  const { filters, pageNumber, setFilter, setPageNumber } = useQueryFilters(SUBSCRIPTION_FILTERS);
  const search = useSearchText(filters.search, (value) => setFilter('search', value));
  const { items = NONE, totalCount = 0, totalPages = 0 } = data?.subscriptions ?? {};
  const plans = data?.plans ?? NONE;

  return {
    subscriptions: items,
    page: { pageNumber, totalCount, totalPages },
    setPageNumber,
    filterProps: {
      search: search.text,
      planId: filters.planId,
      onlyCurrent: filters.onlyCurrent === 'true',
      planOptions: Object.fromEntries(plans.map(({ id, name }) => [id, name])),
      onSearchChange: search.handleChange,
      onPlanChange: ({ target }) => setFilter('planId', target.value),
      onOnlyCurrentChange: ({ target }) => setFilter('onlyCurrent', String(target.checked)),
    },
  };
};
