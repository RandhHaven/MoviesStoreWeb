// src/features/watchlist/components/WatchlistButton.jsx
import { Button } from '@/components/Button';
import { useToggleWatchlist } from '../hooks/useToggleWatchlist';
import './WatchlistButton.css';

/** Interruptor de Mi lista. initialInList es el valor que cargó la pantalla. */
export const WatchlistButton = ({ contentId, initialInList = false }) => {
  const { inList, toggle, loading, message } = useToggleWatchlist(contentId, initialInList);

  return (
    <>
      <Button
        variant={inList ? 'primary' : 'default'}
        aria-label={inList ? 'Quitar de Mi lista' : 'Agregar a Mi lista'}
        title={inList ? 'Quitar de Mi lista' : 'Agregar a Mi lista'}
        disabled={loading}
        onClick={toggle}
      >
        {inList ? '✓ En mi lista' : '+ Mi lista'}
      </Button>
      {message && (
        <span className="watchlist-button-error" role="alert">
          {message}
        </span>
      )}
    </>
  );
};
