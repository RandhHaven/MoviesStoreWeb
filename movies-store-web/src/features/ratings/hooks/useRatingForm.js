// src/features/ratings/hooks/useRatingForm.js
import { useState } from 'react';
import { useForm } from '@/hooks/useForm';
import { useSaveRating } from './useSaveRating';

/**
 * Formulario para valorar (rating null) o cambiar la valoración propia.
 * @param {{ contentId: string, rating: object | null, onSaved: () => void }} options
 */
export const useRatingForm = ({ contentId, rating, onSaved }) => {
  const { values, handleChange } = useForm({
    score: rating ? String(rating.score) : '',
    review: rating?.review ?? '',
  });
  const { saveRating, loading, message } = useSaveRating(contentId);
  const [submitted, setSubmitted] = useState(false);
  const scoreError = submitted && !values.score ? 'Elige de 1 a 5 estrellas.' : '';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (!values.score) return;

    try {
      await saveRating({ score: Number(values.score), review: values.review.trim() || null });
      onSaved();
    } catch {
      // El error lo expone useSaveRating.
    }
  };

  return { values, scoreError, message, loading, handleChange, handleSubmit };
};
