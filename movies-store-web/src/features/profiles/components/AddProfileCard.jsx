// src/features/profiles/components/AddProfileCard.jsx
import './ProfileCard.css';

export const AddProfileCard = ({ disabled = false, onClick }) => (
  <button type="button" className="profile-card" disabled={disabled} onClick={onClick}>
    <span className="profile-card-add-icon" aria-hidden="true">
      +
    </span>
    <span className="profile-card-name">Agregar</span>
  </button>
);
