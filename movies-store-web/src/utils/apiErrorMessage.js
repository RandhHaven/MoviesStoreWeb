// src/utils/apiErrorMessage.js
const NO_CONNECTION_MESSAGE = 'No hay conexión con el servidor de MoviesStore.';

/**
 * Texto para un error de la API que la pantalla no trata de forma específica.
 * Sin estado HTTP (red caída) o con 502 o superior (proxy sin API) el problema es de conexión.
 * @param {{ status?: number }} error
 * @param {string} fallback mensaje cuando la API respondió, pero con error
 */
export const apiErrorMessage = (error, fallback) =>
  error.status && error.status < 502 ? fallback : NO_CONNECTION_MESSAGE;
