import { useCallback, useState } from 'react';
import AuthService from '../services/AuthService';
import { useAuth } from './useAuth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_MIN_LENGTH = 8;

// Reglas de la API (Identity): mínimo 8 caracteres, al menos un número y correo único.
export const validateRegister = ({ email, password, confirmPassword }) => {
  const errors = {};

  if (!email.trim()) errors.email = 'Ingresa tu correo electrónico.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'El correo no tiene un formato válido.';

  if (!password) errors.password = 'Ingresa una contraseña.';
  else if (password.length < PASSWORD_MIN_LENGTH)
    errors.password = `La contraseña debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres.`;
  else if (!/\d/.test(password)) errors.password = 'La contraseña debe incluir al menos un número.';

  if (!confirmPassword) errors.confirmPassword = 'Repite la contraseña.';
  else if (confirmPassword !== password) errors.confirmPassword = 'Las contraseñas no coinciden.';

  return errors;
};

// Traduce los mensajes de Identity que devuelve la API.
const translateApiError = (message) => {
  if (/already taken/i.test(message)) return 'Ya existe una cuenta con ese correo.';
  if (/at least one digit/i.test(message)) return 'La contraseña debe incluir al menos un número.';
  if (/must be at least/i.test(message))
    return `La contraseña debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres.`;
  if (/is invalid/i.test(message)) return 'El correo no es válido.';
  return message;
};

const requestErrorMessage = (error) => {
  if (error.status === 400) return ['Revisa los datos ingresados.'];
  if (error.status && error.status < 502) return ['No pudimos crear tu cuenta. Inténtalo de nuevo en unos minutos.'];
  return ['No hay conexión con el servidor de MoviesStore.'];
};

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
          const apiErrors = [...new Set((result?.errors ?? []).map(translateApiError))];
          setErrors(apiErrors.length ? apiErrors : ['No pudimos crear tu cuenta.']);
          return null;
        }

        const token = await AuthService.signIn({ email, password });
        return startSession(token);
      } catch (error) {
        setErrors(requestErrorMessage(error));
        return null;
      } finally {
        setLoading(false);
      }
    },
    [startSession]
  );

  return { register, loading, errors };
};
