// src/features/auth/components/PasswordToggle.jsx
export const PasswordToggle = ({ visible = false, fieldName = 'contraseña', onToggle }) => (
  <button
    type="button"
    className="auth-toggle-password"
    onClick={onToggle}
    aria-label={`${visible ? 'Ocultar' : 'Mostrar'} ${fieldName}`}
  >
    {visible ? 'Ocultar' : 'Mostrar'}
  </button>
);
