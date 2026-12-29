// src/features/playback/components/PlayerControls.jsx
import { FullscreenIcon, MutedIcon, PauseIcon, PlayIcon, VolumeIcon } from '@/components/Icons';
import { Select } from '@/components/Input';
import { formatTime } from '@/utils/formatTime';
import './PlayerControls.css';

/**
 * Barra del reproductor.
 * @param {{ state: object, qualities?: Record<string, string>, qualityId?: string,
 *   subtitles?: Record<string, string>, subtitleId?: string, fullscreen?: boolean, onToggle: () => void,
 *   onSeek: (seconds: number) => void, onToggleMuted: () => void, onQualityChange: (id: string) => void,
 *   onSubtitleChange: (id: string) => void, onToggleFullscreen: () => void }} props
 */
export const PlayerControls = ({
  state,
  qualities = {},
  qualityId = '',
  subtitles = {},
  subtitleId = '',
  fullscreen = false,
  onToggle,
  onSeek,
  onToggleMuted,
  onQualityChange,
  onSubtitleChange,
  onToggleFullscreen,
}) => {
  const { playing, muted, currentTime, duration } = state;
  const time = `${formatTime(currentTime)} / ${formatTime(duration)}`;

  return (
    <div className="player-controls">
      <div className="player-controls-row">
        <input
          type="range"
          className="player-controls-seek"
          aria-label="Avance"
          aria-valuetext={time}
          min={0}
          max={Math.floor(duration) || 1}
          value={Math.floor(currentTime)}
          disabled={duration === 0}
          onChange={({ target }) => onSeek(Number(target.value))}
        />
        <span className="player-controls-time">{time}</span>
      </div>

      <div className="player-controls-row">
        <button type="button" className="player-controls-button" aria-label={playing ? 'Pausar' : 'Reproducir'} onClick={onToggle}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button
          type="button"
          className="player-controls-button"
          aria-label={muted ? 'Activar sonido' : 'Silenciar'}
          onClick={onToggleMuted}
        >
          {muted ? <MutedIcon /> : <VolumeIcon />}
        </button>
        <span className="player-controls-space" />
        {Object.keys(subtitles).length > 0 && (
          <Select
            className="player-controls-select"
            aria-label="Subtítulos"
            placeholder="Sin subtítulos"
            options={subtitles}
            value={subtitleId}
            onChange={({ target }) => onSubtitleChange(target.value)}
          />
        )}
        <Select
          className="player-controls-select"
          aria-label="Calidad"
          options={qualities}
          value={qualityId}
          onChange={({ target }) => onQualityChange(target.value)}
        />
        <button
          type="button"
          className="player-controls-button"
          aria-label={fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
          onClick={onToggleFullscreen}
        >
          <FullscreenIcon />
        </button>
      </div>
    </div>
  );
};
