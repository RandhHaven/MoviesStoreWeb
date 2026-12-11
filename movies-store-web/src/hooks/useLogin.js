import { useCallback } from 'react';
import AuthService from '../services/AuthService';
import { useApi } from './useApi';
import { useAuth } from './useAuth';

const errorMessage = (error) => {
  if (!error) return null;
  if (error.status === 401) return 'Correo o contraseña incorrectos, o el usuario está bloqueado.';
  if (error.status === 400) return 'Revisa los datos ingresados.';
  if (error.status && error.status < 502) return 'No pudimos iniciar sesión. Inténtalo de nuevo en unos minutos.';
  return 'No hay conexión con el servidor de MoviesStore.';
};

export const useLogin = () => {
  const { startSession } = useAuth();
  const { loading, error, execute } = useApi(AuthService.signIn, [], { immediate: false });

  const login = useCallback(
    async (credentials) => {
      const token = await execute(credentials);
      return startSession(token);
    },
    [execute, startSession]
  );

  return { login, loading, error: errorMessage(error) };
};
