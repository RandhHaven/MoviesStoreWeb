// src/features/ratings/components/RatingInput.jsx
import { classNames } from '@/utils/classNames';
import { MAX_SCORE } from '../utils/ratingRules';
import './RatingInput.css';

const SCORES = Array.from({ length: MAX_SCORE }, (_, index) => index + 1);

/** Selector de estrellas. Son botones de opción: también funciona con las flechas del teclado. */
export const RatingInput = ({ name = 'score', value = '', error = '', onChange }) => (
  <fieldset className="rating-input">
    <legend className="rating-input-label">Tu puntaje</legend>
    <div className="rating-input-stars">
      {SCORES.map((score) => (
        <label key={score} className={classNames('rating-input-star', score <= Number(value) && 'rating-input-star-on')}>
          <input type="radio" name={name} value={score} checked={String(score) === value} onChange={onChange} />
          <span aria-hidden="true">★</span>
          <span className="rating-input-text">{score === 1 ? '1 estrella' : `${score} estrellas`}</span>
        </label>
      ))}
    </div>
    {error && (
      <span className="rating-input-error" role="alert">
        {error}
      </span>
    )}
  </fieldset>
);
