// src/features/ratings/components/ReviewsList.jsx
import { formatDate } from '@/utils/formatDate';
import { RatingStars } from './RatingStars';
import './ReviewsList.css';

export const ReviewsList = ({ reviews = [] }) => (
  <ul className="reviews-list">
    {reviews.map(({ key, profileName, score, review, dateCreated, lastDateModified }) => (
      <li key={key} className="reviews-item">
        <p className="reviews-header">
          <span className="reviews-author">{profileName}</span>
          <RatingStars score={score} />
          <span className="reviews-date">{formatDate(lastDateModified ?? dateCreated)}</span>
        </p>
        {review && <p className="reviews-text">{review}</p>}
      </li>
    ))}
  </ul>
);
