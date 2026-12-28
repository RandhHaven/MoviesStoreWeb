// src/components/Button.jsx
import { classNames } from '@/utils/classNames';
import './Button.css';

/**
 * Botón de la aplicación. El resto de las props (onClick, disabled...) pasan al <button>.
 * @param {{ variant?: 'default' | 'primary' | 'danger', size?: 'medium' | 'small' }} props
 */
export const Button = ({ variant = 'default', size = 'medium', type = 'button', className = '', ...props }) => (
  <button
    type={type}
    className={classNames(
      'ui-button',
      variant !== 'default' && `ui-button-${variant}`,
      size !== 'medium' && `ui-button-${size}`,
      className
    )}
    {...props}
  />
);
