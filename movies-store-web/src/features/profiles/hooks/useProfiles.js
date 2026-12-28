// src/features/profiles/hooks/useProfiles.js
import { useLoaderResource } from '@/hooks/useLoaderResource';

const NO_PROFILES = [];

// Perfiles de la cuenta, cargados por profilesLoader. canAdd es true si no se conoce el límite.
export const useProfiles = () => {
  const { data, reload } = useLoaderResource();
  const profiles = data?.profiles ?? NO_PROFILES;
  const maxProfiles = data?.maxProfiles ?? null;

  return { profiles, canAdd: maxProfiles === null || profiles.length < maxProfiles, reload };
};
