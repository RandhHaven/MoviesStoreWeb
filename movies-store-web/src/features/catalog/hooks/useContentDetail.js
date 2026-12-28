// src/features/catalog/hooks/useContentDetail.js
import { useLoaderResource } from '@/hooks/useLoaderResource';

/**
 * Detalle de una película o serie, cargado por movieLoader o seriesLoader. personal es null si no hay
 * perfil (administrador) o si la clasificación del título supera la del perfil.
 */
export const useContentDetail = () => {
  const { data, reload } = useLoaderResource();
  const { content = null, summary = null, reviews = null, available = false, personal = null } = data ?? {};

  return { content, summary, reviews, available, personal, reload };
};
