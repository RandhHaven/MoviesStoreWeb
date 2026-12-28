// src/features/auth/hooks/useLoginForm.js
import { useCallback, useState } from 'react';
import { useForm } from '@/hooks/useForm';
import { useAuth } from './useAuth';
import { useLogin } from './useLogin';

const INITIAL_VALUES = { email: '', password: '' };

/**
 * Estado del formulario de login. Al iniciar la sesión, PublicRoute se encarga de navegar.
 */
export const useLoginForm = () => {
  const { sessionMessage } = useAuth();
  const { login, loading, error } = useLogin();
  const { values, handleChange } = useForm(INITIAL_VALUES);
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = useCallback(() => setShowPassword((current) => !current), []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login({ email: values.email.trim(), password: values.password });
    } catch {
      // El mensaje de error lo expone useLogin.
    }
  };

  const message = error || sessionMessage;

  return {
    values,
    messages: message ? [message] : [],
    loading,
    canSubmit: Boolean(values.email && values.password),
    showPassword,
    togglePassword,
    handleChange,
    handleSubmit,
  };
};
