// src/features/ratings/components/RatingStars.jsx
import { MAX_SCORE } from '../utils/ratingRules';
import './RatingStars.css';

/** Puntaje de 1 a 5, solo lectura. */
export const RatingStars = ({ score }) => (
  <span className="rating-stars" role="img" aria-label={`${score} de ${MAX_SCORE} estrellas`}>
    {'★'.repeat(score)}
    <span className="rating-stars-off">{'★'.repeat(MAX_SCORE - score)}</span>
  </span>
);
