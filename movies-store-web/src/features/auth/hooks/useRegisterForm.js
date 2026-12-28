// src/features/auth/hooks/useRegisterForm.js
import { useCallback, useState } from 'react';
import { useForm } from '@/hooks/useForm';
import { validateRegister } from '../utils/validateRegister';
import { useRegister } from './useRegister';

const INITIAL_VALUES = { email: '', password: '', confirmPassword: '' };

/**
 * Estado del formulario de registro. Los errores de campo aparecen tras el primer envío.
 * Al crear la cuenta se inicia la sesión y PublicRoute se encarga de navegar.
 */
export const useRegisterForm = () => {
  const { register, loading, errors } = useRegister();
  const { values, handleChange } = useForm(INITIAL_VALUES);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validation = validateRegister(values);

  const togglePassword = useCallback(() => setShowPassword((current) => !current), []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(validation).length > 0) return;
    await register({ email: values.email.trim(), password: values.password });
  };

  return {
    values,
    fieldErrors: submitted ? validation : {},
    messages: errors,
    loading,
    showPassword,
    togglePassword,
    handleChange,
    handleSubmit,
  };
};
