// src/components/EmptyState.jsx
import './EmptyState.css';

/**
 * Listado sin datos: explica por qué y ofrece qué hacer.
 * @param {{ title?: string, text?: string, children?: import('react').ReactNode }} props children: enlace o botón
 */
export const EmptyState = ({ title = '', text = '', children }) => (
  <div className="ui-empty-state">
    <p className="ui-empty-state-title">{title}</p>
    {text && <p className="ui-empty-state-text">{text}</p>}
    {children}
  </div>
);
