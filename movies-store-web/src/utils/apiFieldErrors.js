// src/utils/apiFieldErrors.js
import { API_MESSAGES, UNKNOWN_FIELD_MESSAGE } from '@/constants/apiMessages';

const toCamelCase = (name) => name.charAt(0).toLowerCase() + name.slice(1);

/**
 * Errores de validación (400) traducidos y por campo: { Name: ['...'] } -> { name: 'texto en español' }.
 * Un mensaje sin traducción se cambia por uno genérico, para no mostrar inglés.
 * @param {{ status?: number, errors?: Record<string, string[]> } | null} error
 * @returns {Record<string, string>} vacío si no es un error de validación
 */
export const apiFieldErrors = (error) => {
  if (error?.status !== 400 || !error.errors) return {};

  return Object.fromEntries(
    Object.entries(error.errors).map(([field, messages]) => [
      toCamelCase(field),
      [...new Set(messages.map((message) => API_MESSAGES[message] ?? UNKNOWN_FIELD_MESSAGE))].join(' '),
    ])
  );
};
