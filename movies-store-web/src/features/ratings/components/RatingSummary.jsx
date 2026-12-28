// src/features/ratings/components/RatingSummary.jsx
import './RatingSummary.css';

const formatAverage = (value) => value.toLocaleString('es', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Promedio y cantidad de valoraciones. summary es null si no se pudo cargar: no se muestra nada. */
export const RatingSummary = ({ summary = null }) => {
  if (!summary) return null;
  const { averageScore, ratingCount } = summary;

  return (
    <p className="rating-summary">
      {ratingCount === 0 ? (
        'Sin valoraciones'
      ) : (
        <>
          <span className="rating-summary-star" aria-hidden="true">
            ★
          </span>{' '}
          {formatAverage(averageScore)} ({ratingCount} {ratingCount === 1 ? 'valoración' : 'valoraciones'})
        </>
      )}
    </p>
  );
};
