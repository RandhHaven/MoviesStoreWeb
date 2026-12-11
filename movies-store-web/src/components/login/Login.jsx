import './Login.css'
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from '../../hooks/useForm';
import { useLogin } from '../../hooks/useLogin';

const POSTER_COUNT = 28;

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="login-field-icon">
    <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.3V17h16V7.3l-8 5.3-8-5.3zM5.4 7l6.6 4.4L18.6 7H5.4z" />
  </svg>
);

const LockIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="login-field-icon">
    <path d="M12 2a5 5 0 0 1 5 5v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1V7a5 5 0 0 1 5-5zm6 10H6v8h12v-8zm-6 2a1.5 1.5 0 0 1 .8 2.8V18h-1.6v-1.2A1.5 1.5 0 0 1 12 14zm0-10a3 3 0 0 0-3 3v3h6V7a3 3 0 0 0-3-3z" />
  </svg>
);

const FilmIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="login-brand-icon">
    <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v2h2V5H5zm12 0v2h2V5h-2zM5 9v2h2V9H5zm12 0v2h2V9h-2zM5 13v2h2v-2H5zm12 0v2h2v-2h-2zM5 17v2h2v-2H5zm12 0v2h2v-2h-2zM9 5v14h6V5H9z" />
  </svg>
);

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, error } = useLogin();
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
    <div className="login-page">
      <div className="login-backdrop" aria-hidden="true">
        <div className="login-posters">
          {Array.from({ length: POSTER_COUNT }, (_, index) => (
            <span key={index} className={`login-poster login-poster-${index % 7}`} />
          ))}
        </div>
        <div className="login-overlay" />
      </div>

      <main className="login-card">
        <header className="login-header">
          <div className="login-brand">
            <FilmIcon />
            <span className="login-brand-name">
              Movies<span className="login-brand-accent">Store</span>
            </span>
          </div>
          <h1 className="login-title">Inicia sesión</h1>
          <p className="login-subtitle">Tu cartelera de películas y series te espera.</p>
        </header>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {error && (
            <div className="login-alert" role="alert">
              {error}
            </div>
          )}

          <label className="login-field">
            <span className="login-label">Correo electrónico</span>
            <span className="login-input-wrapper">
              <MailIcon />
              <input
                className="login-input"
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

          <label className="login-field">
            <span className="login-label">Contraseña</span>
            <span className="login-input-wrapper">
              <LockIcon />
              <input
                className="login-input"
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
                className="login-toggle-password"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? 'Ocultar' : 'Mostrar'}
              </button>
            </span>
          </label>

          <button
            type="submit"
            className="login-submit"
            disabled={loading || !values.email || !values.password}
          >
            {loading ? <span className="login-spinner" aria-label="Cargando" /> : 'Entrar'}
          </button>
        </form>

        <footer className="login-footer">
          <span>¿Primera vez en MoviesStore?</span>
          <Link to="/register" className="login-link">
            Crea tu cuenta
          </Link>
        </footer>
      </main>
    </div>
  );
};
