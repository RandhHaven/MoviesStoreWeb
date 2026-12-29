// src/pages/MoviePage.jsx
import { ButtonLink } from '@/components/ButtonLink';
import { ContentDetail } from '@/features/catalog/components/ContentDetail';
import { useContentDetail } from '@/features/catalog/hooks/useContentDetail';
import { movieFacts } from '@/features/catalog/utils/contentRules';
import { RatingSummary } from '@/features/ratings/components/RatingSummary';
import { ReviewsSection } from '@/features/ratings/components/ReviewsSection';
import { WatchlistButton } from '@/features/watchlist/components/WatchlistButton';
import { watchMoviePath } from '@/utils/watchPath';

const MoviePage = () => {
  const { content, summary, reviews, available, personal, reload } = useContentDetail();
  // Sin sesión el loader no trae datos: PrivateRoute redirige a continuación.
  if (!content) return null;

  // key: la ruta es la misma al pasar de un título a otro, y el estado local debe empezar de nuevo.
  return (
    <ContentDetail
      key={content.id}
      content={content}
      facts={movieFacts(content)}
      restricted={!available}
      rating={<RatingSummary summary={summary} />}
      actions={
        personal && (
          <>
            <ButtonLink to={watchMoviePath(content.id)} variant="primary">
              ▶ Ver
            </ButtonLink>
            {personal.inWatchlist !== undefined && (
              <WatchlistButton contentId={content.id} initialInList={personal.inWatchlist} />
            )}
          </>
        )
      }
    >
      <ReviewsSection
        contentId={content.id}
        firstPage={reviews}
        canRate={personal !== null && personal.rating !== undefined}
        ownRating={personal?.rating}
        onChanged={reload}
      />
    </ContentDetail>
  );
};

export default MoviePage;
