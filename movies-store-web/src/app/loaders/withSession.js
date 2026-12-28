// src/app/loaders/withSession.js
import { redirect } from 'react-router-dom';
import { notifyUnauthorized } from '@/api/httpClient';
import { getUserFromToken, tokenStorage } from '@/api/tokenStorage';

/**
 * Protege un loader que necesita sesión. React Router ejecuta los loaders antes de renderizar, así que
 * <PrivateRoute /> no los frena: sin sesión no se llama a la API, se devuelve null y PrivateRoute
 * redirige a /login recordando el destino.
 * @param {(args: { request: Request, params: object, user: object }) => Promise<any>} loader
 */
export const withSession = (loader) => async (args) => {
  const token = tokenStorage.get();
  const user = getUserFromToken(token);
  if (!user) {
    // El token venció con la aplicación abierta: AuthProvider todavía cree que hay sesión.
    if (token) notifyUnauthorized();
    return null;
  }

  try {
    return await loader({ ...args, user });
  } catch (error) {
    // httpClient ya avisó a AuthProvider, que cierra la sesión.
    if (error.status === 401) return null;
    throw error;
  }
};

/**
 * Como withSession, y además exige un rol. Sin él se vuelve al inicio, igual que AdminRoute y ConsumerRoute.
 * @param {string} role valor de ROLES
 */
export const withRole = (role, loader) =>
  withSession((args) => (args.user.roles.includes(role) ? loader(args) : redirect('/')));
