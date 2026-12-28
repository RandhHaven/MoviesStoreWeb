// src/features/watchlist/hooks/useToggleWatchlist.js
import { useState } from 'react';
import { useProfile } from '@/features/profiles/hooks/useProfile';
import { useApi } from '@/hooks/useApi';
import { apiActionMessage } from '@/utils/apiActionMessage';
import WatchlistService from '../services/WatchlistService';

const save = (profileId, contentId, add) =>
  add ? WatchlistService.addContent(profileId, contentId) : WatchlistService.deleteContent(profileId, contentId);

/** Agrega o quita un título de Mi lista del perfil activo. */
export const useToggleWatchlist = (contentId, initialInList) => {
  const { profile } = useProfile();
  const [inList, setInList] = useState(initialInList);
  const { loading, error, execute } = useApi(save, [], { immediate: false });

  const toggle = async () => {
    try {
      await execute(profile.id, contentId, !inList);
      setInList(!inList);
    } catch {
      // El error lo expone useApi: el botón conserva el estado anterior.
    }
  };

  return { inList, toggle, loading, message: apiActionMessage(error, 'No se pudo actualizar tu lista. Inténtalo de nuevo.') };
};
