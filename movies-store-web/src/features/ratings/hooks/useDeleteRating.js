// src/features/ratings/hooks/useDeleteRating.js
import { useProfile } from '@/features/profiles/hooks/useProfile';
import { useApi } from '@/hooks/useApi';
import { apiActionMessage } from '@/utils/apiActionMessage';
import { nullIfNotFound } from '@/utils/nullIfNotFound';
import RatingsService from '../services/RatingsService';

// Si la valoración ya no existe (404) el resultado es el buscado: no es un error.
const remove = (profileId, contentId) => nullIfNotFound(RatingsService.deleteRating(profileId, contentId));

export const useDeleteRating = (contentId) => {
  const { profile } = useProfile();
  const { loading, error, execute } = useApi(remove, [], { immediate: false });

  return {
    deleteRating: () => execute(profile.id, contentId),
    loading,
    message: apiActionMessage(error, 'No se pudo borrar tu valoración. Inténtalo de nuevo.'),
  };
};
