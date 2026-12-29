// src/pages/WatchPage.jsx
import { Button } from '@/components/Button';
import { ButtonLink } from '@/components/ButtonLink';
import { EmptyState } from '@/components/EmptyState';
import { VideoPlayer } from '@/features/playback/components/VideoPlayer';
import { usePlayback } from '@/features/playback/hooks/usePlayback';
import { videosOf } from '@/features/playback/utils/playbackOptions';
import './WatchPage.css';

const WatchPage = () => {
  const { ready, playback, profile, leave } = usePlayback();
  // Sin sesión el loader no trae datos: PrivateRoute redirige a continuación.
  if (!ready) return null;

  if (!playback) {
    return (
      <section className="watch-page-message">
        <EmptyState title="Necesitas una suscripción para ver este título.">
          <div className="watch-page-actions">
            <ButtonLink to="/plans" variant="primary">
              Ver planes
            </ButtonLink>
            <Button onClick={leave}>Volver</Button>
          </div>
        </EmptyState>
      </section>
    );
  }

  const videos = videosOf(playback.assets);
  if (videos.length === 0) {
    return (
      <section className="watch-page-message">
        <EmptyState
          title={`"${playback.title}" no se puede reproducir`}
          text="Todavía no tiene video, o tu plan no incluye las calidades disponibles."
        >
          <div className="watch-page-actions">
            <ButtonLink to="/account/subscription">Mi suscripción</ButtonLink>
            <Button onClick={leave}>Volver</Button>
          </div>
        </EmptyState>
      </section>
    );
  }

  // key: otro título empieza con el estado del reproductor limpio.
  return (
    <VideoPlayer
      key={playback.episodeId ?? playback.contentId}
      playback={playback}
      videos={videos}
      profile={profile}
      onLeave={leave}
    />
  );
};

export default WatchPage;
