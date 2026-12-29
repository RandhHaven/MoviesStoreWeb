// src/features/watchlist/hooks/useMyList.js
import { useRef } from 'react';
import { useProfile } from '@/features/profiles/hooks/useProfile';
import { useApi } from '@/hooks/useApi';
import { useLoaderResource } from '@/hooks/useLoaderResource';
import { apiActionMessage } from '@/utils/apiActionMessage';
import WatchlistService from '../services/WatchlistService';

/** Mi lista del perfil activo, cargada por myListLoader. Al quitar un título se vuelve a cargar. */
export const useMyList = () => {
  const { data, reloading, reload } = useLoaderResource();
  const { profile } = useProfile();
  const { loading, error, execute } = useApi(WatchlistService.deleteContent, [], { immediate: false });
  const titleRef = useRef(null);

  const remove = async (contentId) => {
    try {
      await execute(profile.id, contentId);
    } catch {
      // El error lo expone useApi: el título sigue en la lista.
      return;
    }
    // El botón usado va a desaparecer: sin esto, el foco del teclado se pierde.
    titleRef.current?.focus({ preventScroll: true });
    reload();
  };

  return {
    contents: data?.contents ?? [],
    remove,
    busy: loading || reloading,
    message: apiActionMessage(error, 'No se pudo quitar el título de tu lista. Inténtalo de nuevo.'),
    titleRef,
  };
};
