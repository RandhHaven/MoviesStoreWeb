// src/app/loaders/optional.js
// La API responde 404 con el nombre de la entidad: Entity "Profile" (...) was not found.
export const isMissingProfile = (error) =>
  error.status === 404 && Boolean(error.body?.detail?.includes('"Profile"'));

/**
 * Dato secundario de una pantalla: si falla se usa fallback y el resto se muestra igual. Siguen su curso
 * los errores que no son del dato: sesión vencida, navegación cancelada y perfil borrado.
 * @template T
 * @param {Promise<T>} promise
 * @param {T} fallback
 */
export const optional = async (promise, fallback) => {
  try {
    return await promise;
  } catch (error) {
    if (error.status === 401 || error.name === 'AbortError' || isMissingProfile(error)) throw error;
    return fallback;
  }
};
