// src/features/auth/components/AuthField.jsx
import { useId } from 'react';

/**
 * Campo con icono de las pantallas de acceso. El resto de las props pasan al <input>.
 * @param {{ icon?: import('react').ComponentType, error?: string, hint?: string, action?: import('react').ReactNode }} props
 *   hint se muestra solo si no hay error; action va dentro del campo, a la derecha.
 */
export const AuthField = ({ label = '', icon: FieldIcon, error = '', hint = '', action = null, ...inputProps }) => {
  const errorId = useId();

  return (
    <label className="auth-field">
      <span className="auth-label">{label}</span>
      <span className="auth-input-wrapper">
        {FieldIcon && <FieldIcon className="auth-field-icon" />}
        <input
          className="auth-input"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...inputProps}
        />
        {action}
      </span>
      {error ? (
        <span id={errorId} className="auth-field-error">
          {error}
        </span>
      ) : (
        hint && <span className="auth-field-hint">{hint}</span>
      )}
    </label>
  );
};
