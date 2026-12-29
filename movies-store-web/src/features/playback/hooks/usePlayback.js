// src/features/playback/hooks/usePlayback.js
import { useCallback } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { CONTENT_TYPE } from '@/constants/catalog';
import { useLoaderResource } from '@/hooks/useLoaderResource';
import { contentPath } from '@/utils/contentPath';

const detailPathOf = (playback, movieId) => {
  if (playback?.episodeId) return contentPath(CONTENT_TYPE.SERIES, playback.contentId);
  return movieId ? contentPath(CONTENT_TYPE.MOVIE, movieId) : null;
};

/** Lo que cargó watchLoader y cómo salir del reproductor. playback es null sin una suscripción vigente. */
export const usePlayback = () => {
  const { data } = useLoaderResource();
  const { movieId } = useParams();
  const { key } = useLocation();
  const navigate = useNavigate();
  const { playback = null, profile = null } = data ?? {};
  const detailPath = detailPathOf(playback, movieId);

  // Vuelve al detalle reemplazando al reproductor, para que Atrás no lo abra de nuevo.
  const leave = useCallback(() => {
    if (detailPath) navigate(detailPath, { replace: true });
    // Episodio sin suscripción: no se sabe la serie. "default" es la primera pantalla de la pestaña.
    else if (key !== 'default') navigate(-1);
    else navigate('/', { replace: true });
  }, [detailPath, key, navigate]);

  return { ready: Boolean(data), playback, profile, leave };
};
