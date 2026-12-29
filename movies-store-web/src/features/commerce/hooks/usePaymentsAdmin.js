// src/features/commerce/hooks/usePaymentsAdmin.js
import { useLoaderResource } from '@/hooks/useLoaderResource';
import { useQueryFilters } from '@/hooks/useQueryFilters';
import { useSearchText } from '@/hooks/useSearchText';
import { PAYMENT_FILTERS, isInvalidRange, shortAccountId } from '../utils/adminFilters';

const NONE = [];

/** Pagos de todas las cuentas: página que cargó paymentsAdminLoader y filtros de la URL. */
export const usePaymentsAdmin = () => {
  const { data } = useLoaderResource();
  const { filters, pageNumber, setFilter, setPageNumber } = useQueryFilters(PAYMENT_FILTERS);
  // Al escribir el año a mano el campo pasa por fechas intermedias: se aplica al terminar.
  const from = useSearchText(filters.from, (value) => setFilter('from', value));
  const to = useSearchText(filters.to, (value) => setFilter('to', value));
  const { items = NONE, totalCount = 0, totalPages = 0 } = data?.payments ?? {};
  const { accountId } = filters;

  return {
    payments: items,
    page: { pageNumber, totalCount, totalPages },
    setPageNumber,
    invalidRange: isInvalidRange(filters),
    filterProps: {
      status: filters.status,
      from: from.text,
      to: to.text,
      accountName: accountId && (data?.account?.email ?? shortAccountId(accountId)),
      onStatusChange: ({ target }) => setFilter('status', target.value),
      onFromChange: from.handleChange,
      onToChange: to.handleChange,
      onAccountClear: () => setFilter('accountId', ''),
    },
  };
};
