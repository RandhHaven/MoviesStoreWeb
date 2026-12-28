// src/features/users/hooks/useUsers.js
import { useApi } from '@/hooks/useApi';
import UsersService from '../services/UsersService';

// Cuentas paginadas para administración. Recarga al cambiar cualquier filtro o la página.
export const useUsers = ({ search = '', status = '', role = '', pageNumber = 1, pageSize = 10 } = {}) => {
  const { data, loading, error, execute } = useApi(
    (signal) => UsersService.getUsers({ search, status, role, pageNumber, pageSize }, signal),
    [search, status, role, pageNumber, pageSize]
  );

  return {
    users: data?.items ?? [],
    totalCount: data?.totalCount ?? 0,
    totalPages: data?.totalPages ?? 0,
    loading,
    error,
    reload: execute,
  };
};
