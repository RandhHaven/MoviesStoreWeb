// src/api/tokenStorage.js
// Guarda el JWT de la sesión. sessionStorage: la sesión se cierra al cerrar el navegador.
const TOKEN_KEY = 'moviesstore.token';

export const tokenStorage = {
  get: () => sessionStorage.getItem(TOKEN_KEY),
  set: (token) => sessionStorage.setItem(TOKEN_KEY, token),
  clear: () => sessionStorage.removeItem(TOKEN_KEY),
};

// Lee los claims del JWT sin validarlo (la validación la hace la API).
export const decodeToken = (token) => {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(payload)
        .split('')
        .map((char) => `%${`00${char.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join('')
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
};

const CLAIM_EMAIL = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress';
const CLAIM_NAME = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name';
const CLAIM_ID = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier';
const CLAIM_ROLE = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

// Un JWT con un solo rol lo trae como texto y con varios como arreglo.
const toList = (value) => (Array.isArray(value) ? value : value ? [value] : []);

export const getUserFromToken = (token) => {
  const claims = token ? decodeToken(token) : null;
  if (!claims) return null;
  if (claims.exp && claims.exp * 1000 <= Date.now()) return null;

  return {
    id: claims[CLAIM_ID] ?? claims.nameid ?? null,
    email: claims[CLAIM_EMAIL] ?? claims.email ?? '',
    userName: claims[CLAIM_NAME] ?? claims.name ?? claims.unique_name ?? '',
    roles: toList(claims[CLAIM_ROLE] ?? claims.role),
  };
};
