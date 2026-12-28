// src/app/loaders/withProfile.js
import { redirect } from 'react-router-dom';
import { profileStorage } from '@/api/profileStorage';
import { ROLES } from '@/constants/accounts';
import { isMissingProfile } from './optional';
import { withRole, withSession } from './withSession';

const PROFILES_PATH = '/profiles';

const runWithProfile = async (loader, args) => {
  const profile = profileStorage.get(args.user.id);
  if (!profile) return redirect(PROFILES_PATH);

  try {
    return await loader({ ...args, profile });
  } catch (error) {
    if (!isMissingProfile(error)) throw error;
    // Se borró desde otra pestaña o dispositivo.
    profileStorage.clear();
    return redirect(PROFILES_PATH);
  }
};

/**
 * Loader de una pantalla que trabaja sobre un perfil: solo consumidores y con perfil elegido.
 * @param {(args: { request: Request, params: object, user: object, profile: object }) => Promise<any>} loader
 */
export const withProfile = (loader) => withRole(ROLES.CONSUMER, (args) => runWithProfile(loader, args));

/**
 * Loader de inicio, catálogo y detalle, que también ve el administrador. El consumidor necesita un perfil;
 * el administrador recibe profile: null y el loader omite las peticiones de consumo.
 */
export const withCatalogAccess = (loader) =>
  withSession((args) =>
    args.user.roles.includes(ROLES.CONSUMER) ? runWithProfile(loader, args) : loader({ ...args, profile: null })
  );
