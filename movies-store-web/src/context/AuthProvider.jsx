import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { onUnauthorized } from '../api/httpClient';
import { getUserFromToken, tokenStorage } from '../api/tokenStorage';

export const AuthContext = createContext(null);

const readSession = () => {
  const token = tokenStorage.get();
  const user = getUserFromToken(token);
  if (token && !user) tokenStorage.clear();
  return user ? { token, user } : { token: null, user: null };
};

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(readSession);

  const startSession = useCallback((token) => {
    const user = getUserFromToken(token);
    if (!user) throw new Error('La API devolvió un token no válido.');
    tokenStorage.set(token);
    setSession({ token, user });
    return user;
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clear();
    setSession({ token: null, user: null });
  }, []);

  // Si la API responde 401 con un token guardado, la sesión ya no sirve.
  useEffect(() => onUnauthorized(logout), [logout]);

  const value = useMemo(
    () => ({
      user: session.user,
      token: session.token,
      isAuthenticated: Boolean(session.token),
      startSession,
      logout,
    }),
    [session, startSession, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
