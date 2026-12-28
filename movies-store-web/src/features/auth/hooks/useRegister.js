// src/features/auth/hooks/useRegister.js
import { useCallback, useState } from 'react';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import AuthService from '../services/AuthService';
import { translateRegisterError } from '../utils/validateRegister';
import { useAuth } from './useAuth';

const requestErrorMessage = (error) =>
  error.status === 400
    ? 'Revisa los datos ingresados.'
    : apiErrorMessage(error, 'No pudimos crear tu cuenta. Inténtalo de nuevo en unos minutos.');

export const useRegister = () => {
  const { startSession } = useAuth();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);

  // Crea la cuenta y, si sale bien, inicia sesión con las mismas credenciales.
  const register = useCallback(
    async ({ email, password }) => {
      setLoading(true);
      setErrors([]);
      try {
        const result = await AuthService.register({ email, password });
        if (!result?.succeeded) {
          // Identity repite el mismo problema (p. ej. usuario y correo duplicados): sin repetidos.
          const apiErrors = [...new Set((result?.errors ?? []).map(translateRegisterError))];
          setErrors(apiErrors.length ? apiErrors : ['No pudimos crear tu cuenta.']);
          return null;
        }

        const token = await AuthService.signIn({ email, password });
        return startSession(token);
      } catch (error) {
        setErrors([requestErrorMessage(error)]);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [startSession]
  );

  return { register, loading, errors };
};
