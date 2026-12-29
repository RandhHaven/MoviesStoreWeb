// src/features/playback/components/VideoPlayer.jsx
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { classNames } from '@/utils/classNames';
import { usePlayerScreen } from '../hooks/usePlayerScreen';
import { PlayerControls } from './PlayerControls';
import { PlayerHeader } from './PlayerHeader';
import './VideoPlayer.css';

// Un <track> agregado después de cargar el video empieza oculto.
const showTrack = (element) => {
  if (element) element.track.mode = 'showing';
};

/**
 * Reproductor de una película o un episodio, con el avance del perfil.
 * @param {{ playback: object, videos: object[], profile: object, onLeave: () => void }} props
 *   playback: PlaybackDto. onLeave: volver al detalle; también al terminar
 */
export const VideoPlayer = ({ playback, videos, profile, onLeave }) => {
  const { player, video, quality, subtitles, fullscreen, controlsHidden, wake } = usePlayerScreen({
    playback,
    videos,
    profile,
  });
  const { state } = player;

  return (
    <div
      ref={fullscreen.containerRef}
      className={classNames('video-player', controlsHidden && 'video-player-idle')}
      onPointerMove={wake}
      onPointerDown={wake}
      onKeyDown={wake}
    >
      {/* Los subtítulos se eligen en la barra: cuando hay, se agregan como <track>. */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video
        ref={player.videoRef}
        className="video-player-video"
        src={video.url}
        playsInline
        onClick={player.toggle}
        onEnded={onLeave}
        {...player.events}
      >
        {subtitles.track && (
          <track
            key={subtitles.track.url}
            ref={showTrack}
            kind="subtitles"
            src={subtitles.track.url}
            srcLang={subtitles.track.language}
          />
        )}
      </video>

      {state.loading && (
        <p className="video-player-loading" role="status">
          Cargando...
        </p>
      )}

      <PlayerHeader title={playback.title} onLeave={onLeave} />

      <div className="video-player-messages">
        {state.failed && (
          <Alert>
            No pudimos reproducir el video.{' '}
            <Button size="small" onClick={player.retry}>
              Reintentar
            </Button>
          </Alert>
        )}
        {subtitles.failed && <Alert onClose={subtitles.dismissError}>No pudimos cargar los subtítulos.</Alert>}
      </div>

      <PlayerControls
        state={state}
        qualities={quality.options}
        qualityId={video.id}
        subtitles={subtitles.options}
        subtitleId={subtitles.selectedId}
        fullscreen={fullscreen.active}
        onToggle={player.toggle}
        onSeek={player.seek}
        onToggleMuted={player.toggleMuted}
        onQualityChange={quality.select}
        onSubtitleChange={subtitles.select}
        onToggleFullscreen={fullscreen.toggle}
      />
    </div>
  );
};
