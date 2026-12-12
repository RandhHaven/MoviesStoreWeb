import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useForm } from '../../hooks/useForm';
import { useLogin } from '../../hooks/useLogin';
import { AuthLayout } from '../auth/AuthLayout';
import { LockIcon, MailIcon } from '../auth/AuthIcons';

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, error } = useLogin();
  const { sessionMessage } = useAuth();
  const { values, handleChange } = useForm({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const redirectTo = location.state?.from?.pathname ?? '/';

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login({ email: values.email.trim(), password: values.password });
      navigate(redirectTo, { replace: true });
    } catch {
      // El mensaje de error lo expone useLogin.
    }
  };

  return (
    <AuthLayout
      title="Inicia sesión"
      subtitle="Tu cartelera de películas y series te espera."
      footer={
        <>
          <span>¿Primera vez en MoviesStore?</span>
          <Link to="/register" className="auth-link">
            Crea tu cuenta
          </Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {(error || sessionMessage) && (
          <div className="auth-alert" role="alert">
            {error || sessionMessage}
          </div>
        )}

        <label className="auth-field">
          <span className="auth-label">Correo electrónico</span>
          <span className="auth-input-wrapper">
            <MailIcon />
            <input
              className="auth-input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="tucorreo@ejemplo.com"
              value={values.email}
              onChange={handleChange}
              required
              autoFocus
            />
          </span>
        </label>

        <label className="auth-field">
          <span className="auth-label">Contraseña</span>
          <span className="auth-input-wrapper">
            <LockIcon />
            <input
              className="auth-input"
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={values.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="auth-toggle-password"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            >
              {showPassword ? 'Ocultar' : 'Mostrar'}
            </button>
          </span>
        </label>

        <button
          type="submit"
          className="auth-submit"
          disabled={loading || !values.email || !values.password}
        >
          {loading ? <span className="auth-spinner" aria-label="Cargando" /> : 'Entrar'}
        </button>
      </form>
    </AuthLayout>
  );
};
