// src/features/auth/context/AuthProvider.jsx
import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { onUnauthorized } from '@/api/httpClient';
import { profileStorage } from '@/api/profileStorage';
import { getUserFromToken, tokenStorage } from '@/api/tokenStorage';
import { ROLES, inactiveAccountMessage } from '@/constants/accounts';

export const AuthContext = createContext(null);

const readSession = () => {
  const token = tokenStorage.get();
  const user = getUserFromToken(token);
  if (token && !user) tokenStorage.clear();
  return user ? { token, user } : { token: null, user: null };
};

// Texto para el login cuando la API rechaza un token que estaba en uso.
const sessionEndedMessage = (error) => {
  const accountStatus = error?.body?.accountStatus;
  if (accountStatus) return inactiveAccountMessage(accountStatus, error.body.reason);
  return 'Tu sesión expiró. Inicia sesión de nuevo.';
};

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(readSession);
  const [sessionMessage, setSessionMessage] = useState(null);

  const startSession = useCallback((token) => {
    const user = getUserFromToken(token);
    if (!user) throw new Error('La API devolvió un token no válido.');
    tokenStorage.set(token);
    setSession({ token, user });
    setSessionMessage(null);
    return user;
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clear();
    profileStorage.clear();
    setSession({ token: null, user: null });
  }, []);

  // Si la API responde 401 con un token guardado, la sesión ya no sirve.
  useEffect(
    () =>
      onUnauthorized((error) => {
        setSessionMessage(sessionEndedMessage(error));
        logout();
      }),
    [logout]
  );

  const value = useMemo(() => {
    const roles = session.user?.roles ?? [];
    return {
      user: session.user,
      token: session.token,
      roles,
      isAuthenticated: Boolean(session.token),
      isAdmin: roles.includes(ROLES.ADMINISTRATOR),
      isConsumer: roles.includes(ROLES.CONSUMER),
      sessionMessage,
      startSession,
      logout,
    };
  }, [session, sessionMessage, startSession, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
