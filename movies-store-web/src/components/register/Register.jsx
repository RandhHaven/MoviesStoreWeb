import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from '../../hooks/useForm';
import { PASSWORD_MIN_LENGTH, useRegister, validateRegister } from '../../hooks/useRegister';
import { AuthLayout } from '../auth/AuthLayout';
import { LockIcon, MailIcon } from '../auth/AuthIcons';

const INITIAL_VALUES = { email: '', password: '', confirmPassword: '' };

export const Register = () => {
  const navigate = useNavigate();
  const { register, loading, errors: apiErrors } = useRegister();
  const { values, handleChange } = useForm(INITIAL_VALUES);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const fieldErrors = submitted ? validateRegister(values) : {};

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(validateRegister(values)).length > 0) return;

    const user = await register({ email: values.email.trim(), password: values.password });
    if (user) navigate('/', { replace: true });
  };

  const fieldProps = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': Boolean(fieldErrors[name]),
    'aria-describedby': fieldErrors[name] ? `register-${name}-error` : undefined,
  });

  const FieldError = ({ name }) =>
    fieldErrors[name] ? (
      <span id={`register-${name}-error`} className="auth-field-error">
        {fieldErrors[name]}
      </span>
    ) : null;

  return (
    <AuthLayout
      title="Crea tu cuenta"
      subtitle="Regístrate gratis y accede al catálogo de películas y series."
      footer={
        <>
          <span>¿Ya tienes cuenta?</span>
          <Link to="/login" className="auth-link">
            Inicia sesión
          </Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {apiErrors.length > 0 && (
          <div className="auth-alert" role="alert">
            {apiErrors.length === 1 ? (
              apiErrors[0]
            ) : (
              <ul className="auth-alert-list">
                {apiErrors.map((message) => (
                  <li key={message}>{message}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <label className="auth-field">
          <span className="auth-label">Correo electrónico</span>
          <span className="auth-input-wrapper">
            <MailIcon />
            <input
              className="auth-input"
              type="email"
              autoComplete="email"
              placeholder="tucorreo@ejemplo.com"
              autoFocus
              {...fieldProps('email')}
            />
          </span>
          <FieldError name="email" />
        </label>

        <label className="auth-field">
          <span className="auth-label">Contraseña</span>
          <span className="auth-input-wrapper">
            <LockIcon />
            <input
              className="auth-input"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="••••••••"
              {...fieldProps('password')}
            />
            <button
              type="button"
              className="auth-toggle-password"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? 'Ocultar contraseñas' : 'Mostrar contraseñas'}
            >
              {showPassword ? 'Ocultar' : 'Mostrar'}
            </button>
          </span>
          {fieldErrors.password ? (
            <FieldError name="password" />
          ) : (
            <span className="auth-field-hint">
              Mínimo {PASSWORD_MIN_LENGTH} caracteres, con al menos un número.
            </span>
          )}
        </label>

        <label className="auth-field">
          <span className="auth-label">Repite la contraseña</span>
          <span className="auth-input-wrapper">
            <LockIcon />
            <input
              className="auth-input"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="••••••••"
              {...fieldProps('confirmPassword')}
            />
          </span>
          <FieldError name="confirmPassword" />
        </label>

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? <span className="auth-spinner" aria-label="Creando cuenta" /> : 'Crear cuenta'}
        </button>
      </form>
    </AuthLayout>
  );
};
