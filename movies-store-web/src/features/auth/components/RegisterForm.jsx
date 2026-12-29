// src/features/auth/components/RegisterForm.jsx
import { Link, useLocation } from 'react-router-dom';
import { LockIcon, MailIcon } from '@/components/Icons';
import { useRegisterForm } from '../hooks/useRegisterForm';
import { PASSWORD_MIN_LENGTH } from '../utils/validateRegister';
import { AuthField } from './AuthField';
import { AuthForm } from './AuthForm';
import { PasswordToggle } from './PasswordToggle';

export const RegisterForm = () => {
  // Conserva el destino que pidió PrivateRoute al pasar a la otra pantalla.
  const { state } = useLocation();
  const { values, fieldErrors, messages, loading, showPassword, togglePassword, handleChange, handleSubmit } =
    useRegisterForm();

  const fieldProps = (name) => ({ name, value: values[name], error: fieldErrors[name], onChange: handleChange });
  const passwordType = showPassword ? 'text' : 'password';

  return (
    <AuthForm
      title="Crea tu cuenta"
      subtitle="Regístrate gratis y accede al catálogo de películas y series."
      messages={messages}
      submitLabel="Crear cuenta"
      loadingLabel="Creando cuenta"
      loading={loading}
      onSubmit={handleSubmit}
      footer={
        <>
          <span>¿Ya tienes cuenta?</span>
          <Link to="/login" state={state} className="auth-link">
            Inicia sesión
          </Link>
        </>
      }
    >
      <AuthField
        label="Correo electrónico"
        icon={MailIcon}
        type="email"
        autoComplete="email"
        placeholder="tucorreo@ejemplo.com"
        autoFocus
        {...fieldProps('email')}
      />
      <AuthField
        label="Contraseña"
        icon={LockIcon}
        type={passwordType}
        autoComplete="new-password"
        placeholder="••••••••"
        hint={`Mínimo ${PASSWORD_MIN_LENGTH} caracteres, con al menos un número.`}
        action={<PasswordToggle visible={showPassword} fieldName="contraseñas" onToggle={togglePassword} />}
        {...fieldProps('password')}
      />
      <AuthField
        label="Repite la contraseña"
        icon={LockIcon}
        type={passwordType}
        autoComplete="new-password"
        placeholder="••••••••"
        {...fieldProps('confirmPassword')}
      />
    </AuthForm>
  );
};
