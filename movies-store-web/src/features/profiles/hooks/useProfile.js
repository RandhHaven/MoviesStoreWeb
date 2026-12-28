// src/features/profiles/hooks/useProfile.js
import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { parseProfile, profileStorage } from '@/api/profileStorage';
import { useAuth } from '@/features/auth/hooks/useAuth';

/**
 * Perfil activo de la sesión (null si no se eligió o si la cuenta es administradora).
 * Se lee de profileStorage, la misma fuente que usan los loaders, así que nunca difieren.
 */
export const useProfile = () => {
  const { user } = useAuth();
  const accountId = user?.id ?? null;
  const raw = useSyncExternalStore(profileStorage.subscribe, profileStorage.getRaw);
  const profile = useMemo(() => parseProfile(raw, accountId), [raw, accountId]);

  const selectProfile = useCallback((selected) => profileStorage.set(accountId, selected), [accountId]);

  return { profile, selectProfile };
};
