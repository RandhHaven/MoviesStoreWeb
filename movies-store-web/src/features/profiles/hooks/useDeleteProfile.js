// src/features/profiles/hooks/useDeleteProfile.js
import { useApi } from '@/hooks/useApi';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import { nullIfNotFound } from '@/utils/nullIfNotFound';
import ProfilesService from '../services/ProfilesService';

// Si el perfil ya no existe (404) el resultado es el buscado: no es un error.
const remove = (id) => nullIfNotFound(ProfilesService.deleteProfile(id));

export const useDeleteProfile = () => {
  const { loading, error, execute } = useApi(remove, [], { immediate: false });

  return {
    deleteProfile: execute,
    loading,
    message: error ? apiErrorMessage(error, 'No se pudo borrar el perfil. Inténtalo de nuevo.') : '',
  };
};
