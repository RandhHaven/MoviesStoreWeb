// src/features/auth/components/AuthForm.jsx
import './AuthForm.css';

const AuthAlert = ({ messages = [] }) => {
  if (messages.length === 0) return null;

  return (
    <div className="auth-alert" role="alert">
      {messages.length === 1 ? (
        messages[0]
      ) : (
        <ul className="auth-alert-list">
          {messages.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

/**
 * Estructura común de login y registro: título, avisos, campos, botón de envío y pie.
 * @param {{ messages?: string[], loadingLabel?: string }} props
 */
export const AuthForm = ({
  title = '',
  subtitle = '',
  messages = [],
  submitLabel = 'Enviar',
  loadingLabel = 'Cargando',
  loading = false,
  disabled = false,
  footer = null,
  onSubmit,
  children,
}) => (
  <>
    <header className="auth-header">
      <h1 className="auth-title">{title}</h1>
      {subtitle && <p className="auth-subtitle">{subtitle}</p>}
    </header>

    <form className="auth-form" onSubmit={onSubmit} noValidate>
      <AuthAlert messages={messages} />
      {children}
      <button type="submit" className="auth-submit" disabled={loading || disabled}>
        {loading ? <span className="auth-spinner" aria-label={loadingLabel} /> : submitLabel}
      </button>
    </form>

    {footer && <footer className="auth-footer">{footer}</footer>}
  </>
);
