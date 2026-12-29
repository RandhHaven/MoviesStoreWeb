// src/features/catalog/components/ContentCard.jsx
import { Link } from 'react-router-dom';
import { Poster } from '@/components/Poster';
import { AGE_RATING_LABELS } from '@/constants/catalog';
import './ContentCard.css';

/**
 * Póster con enlace al detalle.
 * @param {{ to: string, title: string, posterUrl?: string, caption?: string, badge?: string,
 *   ageRating?: number, progress?: number }} props progress: porcentaje visto
 */
export const ContentCard = ({ to, title, posterUrl = '', caption = '', badge = '', ageRating, progress }) => (
  <Link to={to} className="content-card">
    <span className="content-card-poster">
      <Poster url={posterUrl} />
      {badge && <span className="content-card-badge">{badge}</span>}
      {ageRating !== undefined && <span className="content-card-rating">{AGE_RATING_LABELS[ageRating]}</span>}
      {progress !== undefined && (
        <span className="content-card-progress" role="img" aria-label={`Visto: ${progress} %`}>
          <span style={{ width: `${progress}%` }} />
        </span>
      )}
    </span>
    <span className="content-card-title" title={title}>
      {title}
    </span>
    {caption && <span className="content-card-caption">{caption}</span>}
  </Link>
);
