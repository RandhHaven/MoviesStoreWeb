// src/features/watchlist/components/RemoveFromListButton.jsx
import './RemoveFromListButton.css';

/** Botón ✕ sobre el póster de un título de Mi lista. */
export const RemoveFromListButton = ({ title, disabled = false, onClick }) => (
  <button
    type="button"
    className="remove-from-list-button"
    aria-label={`Quitar ${title} de Mi lista`}
    title="Quitar de Mi lista"
    disabled={disabled}
    onClick={onClick}
  >
    <span aria-hidden="true">✕</span>
  </button>
);
