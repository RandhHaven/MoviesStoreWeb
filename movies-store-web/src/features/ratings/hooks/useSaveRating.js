// src/features/ratings/hooks/useSaveRating.js
import { useProfile } from '@/features/profiles/hooks/useProfile';
import { useApi } from '@/hooks/useApi';
import { apiActionMessage } from '@/utils/apiActionMessage';
import RatingsService from '../services/RatingsService';

// Crea o reemplaza la valoración del perfil activo: saveRating({ score, review }).
export const useSaveRating = (contentId) => {
  const { profile } = useProfile();
  const { loading, error, execute } = useApi(RatingsService.updateRating, [], { immediate: false });

  return {
    saveRating: (rating) => execute(profile.id, contentId, rating),
    loading,
    message: apiActionMessage(error, 'No se pudo guardar tu valoración. Inténtalo de nuevo.'),
  };
};
