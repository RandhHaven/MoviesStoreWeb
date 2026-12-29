// src/features/playback/components/HistoryList.jsx
import { Link } from 'react-router-dom';
import { ButtonLink } from '@/components/ButtonLink';
import { Poster } from '@/components/Poster';
import { formatDate } from '@/utils/formatDate';
import { toHistoryItem } from '../utils/progressCard';
import './HistoryList.css';

/** Reproducciones del perfil, lo último primero. Cada fila lleva al detalle del título y ▶ lo reproduce. */
export const HistoryList = ({ items = [] }) => (
  <ul className="history-list">
    {items.map(toHistoryItem).map(({ id, to, watchTo, title, posterUrl, episode, completed, progress, watchedAt }) => (
      <li key={id} className="history-row">
        <Link to={to} className="history-item">
          <span className="history-poster">
            <Poster url={posterUrl} />
          </span>
          <span className="history-text">
            <span className="history-title">{title}</span>
            {episode && <span className="history-episode">{episode}</span>}
          </span>
          <span className="history-status">
            {!completed && (
              <span className="history-progress" aria-hidden="true">
                <span style={{ width: `${progress}%` }} />
              </span>
            )}
            {completed ? 'Visto' : `${progress} %`}
          </span>
          <span className="history-date">{formatDate(watchedAt)}</span>
        </Link>
        <ButtonLink to={watchTo} size="small" label={`Ver ${[title, episode].filter(Boolean).join(', ')}`}>
          ▶
        </ButtonLink>
      </li>
    ))}
  </ul>
);
