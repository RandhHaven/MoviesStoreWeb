// src/components/Alert.jsx
import './Alert.css';

/**
 * Aviso en línea. Con onClose muestra el botón para descartarlo.
 * @param {{ variant?: 'error' | 'success', onClose?: () => void }} props
 */
export const Alert = ({ variant = 'error', onClose, children }) => (
  <div className={`ui-alert ui-alert-${variant}`} role={variant === 'error' ? 'alert' : 'status'}>
    {children}
    {onClose && (
      <button type="button" className="ui-alert-close" onClick={onClose} aria-label="Cerrar aviso">
        ×
      </button>
    )}
  </div>
);
