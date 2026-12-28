// src/features/users/hooks/useUsersAdmin.js
import { useCallback, useEffect, useState } from 'react';
import { ROLES } from '@/constants/accounts';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import { STATUS_CHANGE } from '../utils/accountStatusActions';
import { useUsers } from './useUsers';

const PAGE_SIZE = 10;
const INITIAL_FILTERS = { search: '', status: '', role: ROLES.CONSUMER };

const loadErrorMessage = (error) => {
  if (!error) return null;
  if (error.status === 403) return 'Tu sesión no tiene permisos de administrador. Cierra sesión y vuelve a entrar.';
  return apiErrorMessage(error, 'No se pudieron cargar las cuentas. Inténtalo de nuevo.');
};

/**
 * Estado de la pantalla de cuentas: filtros, página, listado, diálogo de cambio de estado y aviso.
 */
export const useUsersAdmin = () => {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [pageNumber, setPageNumber] = useState(1);
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState(null);

  const { status, role } = filters;
  const search = useDebouncedValue(filters.search.trim());
  const { users, totalCount, totalPages, loading, error, reload } = useUsers({
    search,
    status,
    role,
    pageNumber,
    pageSize: PAGE_SIZE,
  });

  // Un filtro nuevo vuelve a la primera página.
  useEffect(() => setPageNumber(1), [search, status, role]);

  const handleFilterChange = useCallback(({ target }) => {
    setFilters((current) => ({ ...current, [target.name]: target.value }));
  }, []);

  // El error de la recarga lo expone useUsers.
  const retry = useCallback(() => reload().catch(() => {}), [reload]);

  const openStatusDialog = useCallback((account, targetStatus) => {
    setNotice(null);
    setDialog({ account, targetStatus });
  }, []);

  const closeStatusDialog = useCallback(() => setDialog(null), []);
  const dismissNotice = useCallback(() => setNotice(null), []);

  const handleStatusSaved = useCallback(
    (updated) => {
      setNotice(`Cuenta de ${updated.email} ${STATUS_CHANGE[updated.status].done}.`);
      setDialog(null);
      retry();
    },
    [retry]
  );

  return {
    filters,
    handleFilterChange,
    users,
    page: { pageNumber, totalPages, totalCount },
    setPageNumber,
    loading,
    errorMessage: loadErrorMessage(error),
    retry,
    dialog,
    openStatusDialog,
    closeStatusDialog,
    handleStatusSaved,
    notice,
    dismissNotice,
  };
};
