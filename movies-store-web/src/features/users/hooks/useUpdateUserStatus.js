// src/features/users/hooks/useUpdateUserStatus.js
import { useApi } from '@/hooks/useApi';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import UsersService from '../services/UsersService';

const errorMessages = (error) => {
  if (!error) return [];
  if (error.status === 400 && error.errors) return Object.values(error.errors).flat();
  if (error.status === 403) return ['No tienes permisos para cambiar el estado de cuentas.'];
  if (error.status === 404) return ['La cuenta ya no existe.'];
  return [apiErrorMessage(error, 'No se pudo actualizar la cuenta. Inténtalo de nuevo.')];
};

// Bloquea, inhabilita o reactiva una cuenta. updateStatus devuelve la cuenta actualizada.
export const useUpdateUserStatus = () => {
  const { loading, error, execute } = useApi(UsersService.updateUserStatus, [], { immediate: false });

  return { updateStatus: execute, loading, errors: errorMessages(error) };
};
