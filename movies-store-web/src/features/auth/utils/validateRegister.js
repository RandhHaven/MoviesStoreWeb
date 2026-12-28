// src/features/auth/utils/validateRegister.js
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_MIN_LENGTH = 8;

/**
 * Reglas de la API (Identity): mínimo 8 caracteres, al menos un número y correo único.
 * @returns {{ email?: string, password?: string, confirmPassword?: string }} errores por campo
 */
export const validateRegister = ({ email, password, confirmPassword }) => {
  const errors = {};

  if (!email.trim()) errors.email = 'Ingresa tu correo electrónico.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'El correo no tiene un formato válido.';

  if (!password) errors.password = 'Ingresa una contraseña.';
  else if (password.length < PASSWORD_MIN_LENGTH)
    errors.password = `La contraseña debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres.`;
  else if (!/\d/.test(password)) errors.password = 'La contraseña debe incluir al menos un número.';

  if (!confirmPassword) errors.confirmPassword = 'Repite la contraseña.';
  else if (confirmPassword !== password) errors.confirmPassword = 'Las contraseñas no coinciden.';

  return errors;
};

// Traduce los mensajes de Identity que devuelve la API.
export const translateRegisterError = (message) => {
  if (/already taken/i.test(message)) return 'Ya existe una cuenta con ese correo.';
  if (/at least one digit/i.test(message)) return 'La contraseña debe incluir al menos un número.';
  if (/must be at least/i.test(message))
    return `La contraseña debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres.`;
  if (/is invalid/i.test(message)) return 'El correo no es válido.';
  return message;
};
