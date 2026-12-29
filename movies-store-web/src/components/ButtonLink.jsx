// src/components/ButtonLink.jsx
import { Link } from 'react-router-dom';
import { classNames } from '@/utils/classNames';
import './Button.css';

/**
 * Enlace con aspecto de botón. Con to navega dentro de la SPA; con href abre un sitio externo en otra pestaña.
 * @param {{ to?: string, href?: string, variant?: 'default' | 'primary' | 'danger' }} props
 */
export const ButtonLink = ({ to = '', href = '', variant = 'default', children }) => {
  const className = classNames('ui-button ui-button-link', variant !== 'default' && `ui-button-${variant}`);

  return to ? (
    <Link to={to} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
};
