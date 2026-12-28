// src/api/profileStorage.js
// Perfil activo de la sesión, guardado junto al id de su cuenta. Es la única fuente: lo leen los loaders
// (fuera de React) y useProfile, que se entera de los cambios con subscribe.
const PROFILE_KEY = 'moviesstore.profile';

const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());

/** Perfil guardado para esa cuenta, o null. El de otra cuenta se ignora. */
export const parseProfile = (raw, accountId) => {
  if (!raw || !accountId) return null;
  try {
    const stored = JSON.parse(raw);
    return stored.accountId === accountId ? stored.profile ?? null : null;
  } catch {
    return null;
  }
};

export const profileStorage = {
  getRaw: () => sessionStorage.getItem(PROFILE_KEY),
  get: (accountId) => parseProfile(profileStorage.getRaw(), accountId),
  set: (accountId, profile) => {
    sessionStorage.setItem(PROFILE_KEY, JSON.stringify({ accountId, profile }));
    notify();
  },
  clear: () => {
    sessionStorage.removeItem(PROFILE_KEY);
    notify();
  },
  // Ajusta la copia guardada a los perfiles que devolvió la API: la actualiza si se editó, la borra si ya no existe.
  sync: (accountId, profiles) => {
    const active = profileStorage.get(accountId);
    if (!active) return;
    const current = profiles.find(({ id }) => id === active.id);
    if (current) profileStorage.set(accountId, current);
    else profileStorage.clear();
  },
  subscribe: (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
