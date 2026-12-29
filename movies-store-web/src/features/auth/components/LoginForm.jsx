// src/features/auth/components/LoginForm.jsx
import { Link, useLocation } from 'react-router-dom';
import { LockIcon, MailIcon } from '@/components/Icons';
import { useLoginForm } from '../hooks/useLoginForm';
import { AuthField } from './AuthField';
import { AuthForm } from './AuthForm';
import { PasswordToggle } from './PasswordToggle';

export const LoginForm = () => {
  // Conserva el destino que pidió PrivateRoute al pasar a la otra pantalla.
  const { state } = useLocation();
  const { values, messages, loading, canSubmit, showPassword, togglePassword, handleChange, handleSubmit } =
    useLoginForm();

  return (
    <AuthForm
      title="Inicia sesión"
      subtitle="Tu cartelera de películas y series te espera."
      messages={messages}
      submitLabel="Entrar"
      loading={loading}
      disabled={!canSubmit}
      onSubmit={handleSubmit}
      footer={
        <>
          <span>¿Primera vez en MoviesStore?</span>
          <Link to="/register" state={state} className="auth-link">
            Crea tu cuenta
          </Link>
        </>
      }
    >
      <AuthField
        label="Correo electrónico"
        icon={MailIcon}
        type="email"
        name="email"
        autoComplete="email"
        placeholder="tucorreo@ejemplo.com"
        value={values.email}
        onChange={handleChange}
        required
        autoFocus
      />
      <AuthField
        label="Contraseña"
        icon={LockIcon}
        type={showPassword ? 'text' : 'password'}
        name="password"
        autoComplete="current-password"
        placeholder="••••••••"
        value={values.password}
        onChange={handleChange}
        required
        action={<PasswordToggle visible={showPassword} onToggle={togglePassword} />}
      />
    </AuthForm>
  );
};
