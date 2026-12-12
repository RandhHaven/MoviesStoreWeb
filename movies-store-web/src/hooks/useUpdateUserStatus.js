import UsersService from '../services/UsersService';
import { useApi } from './useApi';

const errorMessages = (error) => {
  if (!error) return [];
  if (error.status === 400 && error.errors) return Object.values(error.errors).flat();
  if (error.status === 403) return ['No tienes permisos para cambiar el estado de cuentas.'];
  if (error.status === 404) return ['La cuenta ya no existe.'];
  if (error.status && error.status < 502) return ['No se pudo actualizar la cuenta. Inténtalo de nuevo.'];
  return ['No hay conexión con el servidor de MoviesStore.'];
};

// Bloquea, inhabilita o reactiva una cuenta. updateStatus devuelve la cuenta actualizada.
export const useUpdateUserStatus = () => {
  const { loading, error, execute } = useApi(UsersService.updateUserStatus, [], { immediate: false });

  return { updateStatus: execute, loading, errors: errorMessages(error) };
};
