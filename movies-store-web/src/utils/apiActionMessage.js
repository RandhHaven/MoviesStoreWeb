// src/utils/apiActionMessage.js
import { apiErrorMessage } from './apiErrorMessage';
import { apiFieldErrors } from './apiFieldErrors';

/**
 * Texto único para el error de una acción sin errores por campo en pantalla: la validación traducida
 * de la API o, si no la hay, el mensaje general.
 * @param {object | null} error
 * @param {string} fallback
 */
export const apiActionMessage = (error, fallback) => {
  if (!error) return '';
  const messages = [...new Set(Object.values(apiFieldErrors(error)))];
  return messages.length > 0 ? messages.join(' ') : apiErrorMessage(error, fallback);
};
