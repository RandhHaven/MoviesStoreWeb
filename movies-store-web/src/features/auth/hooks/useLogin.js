// src/features/auth/hooks/useLogin.js
import { useCallback } from 'react';
import { inactiveAccountMessage } from '@/constants/accounts';
import { useApi } from '@/hooks/useApi';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import AuthService from '../services/AuthService';
import { useAuth } from './useAuth';

const errorMessage = (error) => {
  if (!error) return null;
  // 403 con accountStatus: credenciales correctas, pero la cuenta está bloqueada o inhabilitada.
  if (error.status === 403 && error.body?.accountStatus) {
    return inactiveAccountMessage(error.body.accountStatus, error.body.reason);
  }
  if (error.status === 401) return 'Correo o contraseña incorrectos, o el usuario está bloqueado.';
  if (error.status === 400) return 'Revisa los datos ingresados.';
  return apiErrorMessage(error, 'No pudimos iniciar sesión. Inténtalo de nuevo en unos minutos.');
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
