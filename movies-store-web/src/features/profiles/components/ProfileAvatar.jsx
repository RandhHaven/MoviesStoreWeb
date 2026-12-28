// src/features/profiles/components/ProfileAvatar.jsx
import { useState } from 'react';
import './ProfileAvatar.css';

const COLORS = 6;

// Color estable por perfil, para distinguir a los que no tienen imagen.
const colorOf = (id) => [...id].reduce((total, char) => total + char.charCodeAt(0), 0) % COLORS;

/**
 * Imagen del perfil; sin imagen, o si no carga, su inicial. Es decorativa: el nombre va siempre al lado.
 * @param {{ profile: { id: string, name: string, avatarUrl?: string }, size?: 'small' | 'large' }} props
 */
export const ProfileAvatar = ({ profile, size = 'large' }) => {
  const [failedUrl, setFailedUrl] = useState(null);
  const { id, name, avatarUrl } = profile;

  return (
    <span className={`profile-avatar profile-avatar-${size} profile-avatar-color-${colorOf(id)}`} aria-hidden="true">
      {avatarUrl && avatarUrl !== failedUrl ? (
        <img src={avatarUrl} alt="" referrerPolicy="no-referrer" onError={() => setFailedUrl(avatarUrl)} />
      ) : (
        [...name][0]?.toUpperCase()
      )}
    </span>
  );
};
