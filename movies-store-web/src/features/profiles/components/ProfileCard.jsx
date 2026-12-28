// src/features/profiles/components/ProfileCard.jsx
import { Button } from '@/components/Button';
import { ProfileAvatar } from './ProfileAvatar';
import './ProfileCard.css';

/**
 * Perfil del selector. Al pulsarlo se elige; en modo administrar muestra Editar y Borrar.
 * @param {{ profile: object, managing?: boolean, onSelect: Function, onEdit: Function, onDelete: Function }} props
 */
export const ProfileCard = ({ profile, managing = false, onSelect, onEdit, onDelete }) => {
  const { name, isKids } = profile;
  const content = (
    <>
      <ProfileAvatar profile={profile} />
      <span className="profile-card-name">{name}</span>
      {isKids && <span className="profile-card-kids">Infantil</span>}
    </>
  );

  if (!managing) {
    return (
      <button type="button" className="profile-card" onClick={() => onSelect(profile)}>
        {content}
      </button>
    );
  }

  return (
    <div className="profile-card">
      {content}
      <div className="profile-card-actions">
        <Button size="small" onClick={() => onEdit(profile)} aria-label={`Editar ${name}`}>
          Editar
        </Button>
        <Button size="small" onClick={() => onDelete(profile)} aria-label={`Borrar ${name}`}>
          Borrar
        </Button>
      </div>
    </div>
  );
};
