// src/components/Badge.jsx
import './Badge.css';

/**
 * Etiqueta de estado.
 * @param {{ variant?: 'success' | 'danger' | 'accent' | 'muted' }} props
 */
export const Badge = ({ variant = 'muted', children }) => (
  <span className={`ui-badge ui-badge-${variant}`}>{children}</span>
);
