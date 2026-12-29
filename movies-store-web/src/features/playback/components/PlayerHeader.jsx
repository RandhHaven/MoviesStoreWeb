// src/features/playback/components/PlayerHeader.jsx
import './PlayerHeader.css';

/** Salida y título del reproductor y de sus avisos. */
export const PlayerHeader = ({ title = '', onLeave }) => (
  <header className="player-header">
    <button type="button" className="player-header-back" onClick={onLeave}>
      ← Volver
    </button>
    {title && <h1 className="player-header-title">{title}</h1>}
  </header>
);
