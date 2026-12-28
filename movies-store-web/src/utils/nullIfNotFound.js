// src/utils/nullIfNotFound.js

/**
 * Convierte un 404 en null, para recursos que pueden no existir (sin suscripción, sin valoración).
 * @template T
 * @param {Promise<T>} promise
 * @returns {Promise<T | null>}
 */
export const nullIfNotFound = async (promise) => {
  try {
    return await promise;
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
};
