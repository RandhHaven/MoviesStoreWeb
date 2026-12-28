// src/features/ratings/hooks/useReviews.js
import { useState } from 'react';
import { useApi } from '@/hooks/useApi';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import RatingsService from '../services/RatingsService';

// La API no da un id: el nombre del perfil y la fecha de alta identifican una reseña.
const keyOf = ({ profileName, dateCreated }) => `${profileName}|${dateCreated}`;

/**
 * Reseñas de un título: la primera página la carga el loader y las demás se agregan a pedido.
 * Si el loader trae otra primera página (se guardó una valoración), se vuelve a empezar.
 */
export const useReviews = (contentId, firstPage) => {
  const [more, setMore] = useState({ firstPage, pages: [] });
  const { loading, error, execute } = useApi(
    (pageNumber) => RatingsService.getContentRatings(contentId, { pageNumber }),
    [contentId],
    { immediate: false }
  );
  const pages = [firstPage, ...(more.firstPage === firstPage ? more.pages : [])];

  // Si entró una reseña nueva entre dos páginas, la última de una se repite en la otra.
  const reviews = [...new Map(pages.flatMap(({ items }) => items).map((item) => [keyOf(item), item])).entries()].map(
    ([key, review]) => ({ key, ...review })
  );

  const loadMore = async () => {
    try {
      const next = await execute(pages.length + 1);
      setMore({ firstPage, pages: [...pages.slice(1), next] });
    } catch {
      // El error lo expone useApi.
    }
  };

  return {
    reviews,
    hasMore: pages.length < pages[pages.length - 1].totalPages,
    loadMore,
    loading,
    message: error ? apiErrorMessage(error, 'No se pudieron cargar más reseñas. Inténtalo de nuevo.') : '',
  };
};
