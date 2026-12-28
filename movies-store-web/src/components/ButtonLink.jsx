// src/components/ButtonLink.jsx
import { classNames } from '@/utils/classNames';
import './Button.css';

/**
 * Enlace a un sitio externo con aspecto de botón; abre otra pestaña. Para navegar en la SPA se usa <Link>.
 * @param {{ href: string, variant?: 'default' | 'primary' | 'danger' }} props
 */
export const ButtonLink = ({ href, variant = 'default', children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={classNames('ui-button ui-button-link', variant !== 'default' && `ui-button-${variant}`)}
  >
    {children}
  </a>
);
