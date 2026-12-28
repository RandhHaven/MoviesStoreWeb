// src/components/Checkbox.jsx
import './Checkbox.css';

// Casilla con su texto. El resto de las props (name, checked, onChange...) pasan al <input>.
export const Checkbox = ({ label = '', ...props }) => (
  <label className="ui-checkbox">
    <input type="checkbox" className="ui-checkbox-input" {...props} />
    <span>{label}</span>
  </label>
);
