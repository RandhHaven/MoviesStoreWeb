// src/components/FormField.jsx
import './FormField.css';

// Etiqueta + control (children) + error y ayuda opcionales.
export const FormField = ({ label = '', error = '', hint = '', children }) => (
  <label className="ui-field">
    <span className="ui-field-label">{label}</span>
    {children}
    {error && <span className="ui-field-error">{error}</span>}
    {hint && <span className="ui-field-hint">{hint}</span>}
  </label>
);
