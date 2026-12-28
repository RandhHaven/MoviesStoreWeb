// src/features/ratings/components/ReviewsSection.jsx
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { useOwnRating } from '../hooks/useOwnRating';
import { useReviews } from '../hooks/useReviews';
import { DeleteRatingDialog } from './DeleteRatingDialog';
import { RatingDialog } from './RatingDialog';
import { ReviewsList } from './ReviewsList';
import './ReviewsSection.css';

/**
 * Reseñas de un título y valoración propia.
 * @param {{ contentId: string, firstPage: object, canRate?: boolean, ownRating?: object | null,
 *   onChanged: () => void }} props onChanged: recarga promedio, reseñas y valoración propia
 */
export const ReviewsSection = ({ contentId, firstPage, canRate = false, ownRating = null, onChanged }) => {
  const { reviews, hasMore, loadMore, loading, message } = useReviews(contentId, firstPage);
  const own = useOwnRating(onChanged);

  return (
    <section>
      <header className="reviews-section-header">
        <h2 className="reviews-section-title">Reseñas</h2>
        {canRate && <Button onClick={own.openForm}>{ownRating ? '★ Tu valoración' : '★ Valorar'}</Button>}
      </header>

      {own.notice && (
        <Alert variant="success" onClose={own.dismissNotice}>
          {own.notice}
        </Alert>
      )}

      {reviews.length > 0 ? (
        <ReviewsList reviews={reviews} />
      ) : (
        <p className="reviews-section-empty">Todavía no hay reseñas.</p>
      )}
      {message && <Alert>{message}</Alert>}
      {hasMore && (
        <Button className="reviews-section-more" onClick={loadMore} disabled={loading}>
          {loading ? 'Cargando...' : 'Ver más reseñas'}
        </Button>
      )}

      {own.formOpen && (
        <RatingDialog
          contentId={contentId}
          rating={ownRating}
          onClose={own.closeDialog}
          onSaved={own.handleSaved}
          onDelete={own.openDelete}
        />
      )}
      {own.deleteOpen && (
        <DeleteRatingDialog contentId={contentId} onClose={own.closeDialog} onDeleted={own.handleDeleted} />
      )}
    </section>
  );
};
