// src/components/Input.jsx
import { forwardRef } from 'react';
import { classNames } from '@/utils/classNames';
import './Input.css';

export const Input = forwardRef(({ className = '', ...props }, ref) => (
  <input ref={ref} className={classNames('ui-input', className)} {...props} />
));
Input.displayName = 'Input';

export const Textarea = forwardRef(({ className = '', rows = 3, ...props }, ref) => (
  <textarea ref={ref} rows={rows} className={classNames('ui-input ui-textarea', className)} {...props} />
));
Textarea.displayName = 'Textarea';

/**
 * Lista desplegable.
 * @param {{ placeholder?: string, options?: Record<string, string> }} props
 *   options: valor -> texto, como los *_LABELS de constants. placeholder: opción con valor vacío.
 */
export const Select = forwardRef(({ className = '', placeholder = '', options = {}, ...props }, ref) => (
  <select ref={ref} className={classNames('ui-input', className)} {...props}>
    {placeholder && <option value="">{placeholder}</option>}
    {Object.entries(options).map(([value, label]) => (
      <option key={value} value={value}>
        {label}
      </option>
    ))}
  </select>
));
Select.displayName = 'Select';
