// src/pages/HomePage.jsx
import { EmptyState } from '@/components/EmptyState';
import { CONTENT_TYPE } from '@/constants/catalog';
import { ContentRow } from '@/features/catalog/components/ContentRow';
import { useHome } from '@/features/catalog/hooks/useHome';
import { toContentCard } from '@/features/catalog/utils/contentCard';
import { SubscriptionNotice } from '@/features/commerce/components/SubscriptionNotice';
import { toProgressCard } from '@/features/playback/utils/progressCard';
import './HomePage.css';

const HomePage = () => {
  const { movies, series, continueWatching, watchlist, needsSubscription, isEmpty } = useHome();

  return (
    <div className="home-page">
      <h1 className="home-page-title">Inicio</h1>
      {needsSubscription && <SubscriptionNotice />}
      {isEmpty && (
        <EmptyState
          title="Todavía no hay títulos para mostrar"
          text="Cuando se publiquen películas y series para tu perfil, las verás aquí."
        />
      )}
      <ContentRow title="Seguir viendo" cards={continueWatching.map(toProgressCard)} />
      <ContentRow title="Mi lista" cards={watchlist.map(toContentCard)} allTo="/my-list" />
      <ContentRow title="Películas" cards={movies.map(toContentCard)} allTo={`/catalog?type=${CONTENT_TYPE.MOVIE}`} />
      <ContentRow title="Series" cards={series.map(toContentCard)} allTo={`/catalog?type=${CONTENT_TYPE.SERIES}`} />
    </div>
  );
};

export default HomePage;
