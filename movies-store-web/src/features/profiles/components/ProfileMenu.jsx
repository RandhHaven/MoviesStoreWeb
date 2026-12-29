// src/features/profiles/components/ProfileMenu.jsx
import { Link } from 'react-router-dom';
import { usePopover } from '@/hooks/usePopover';
import { ProfileAvatar } from './ProfileAvatar';
import './ProfileMenu.css';

const LINKS = [
  { to: '/profiles', label: 'Cambiar de perfil' },
  { to: '/history', label: 'Historial' },
  { to: '/account/subscription', label: 'Mi suscripción' },
  { to: '/account/payments', label: 'Mis pagos' },
];

/** Menú del perfil activo en la barra superior. */
export const ProfileMenu = ({ profile, onLogout }) => {
  const { open, toggle, close, containerRef } = usePopover();

  return (
    <div className="profile-menu" ref={containerRef}>
      <button
        type="button"
        className="profile-menu-button"
        aria-expanded={open}
        aria-label={`Perfil ${profile.name}`}
        onClick={toggle}
      >
        <ProfileAvatar profile={profile} size="small" />
        <span className="profile-menu-name">{profile.name}</span>
        <span className="profile-menu-arrow" aria-hidden="true" />
      </button>

      {open && (
        <div className="profile-menu-panel">
          {LINKS.map(({ to, label }) => (
            <Link key={to} to={to} className="profile-menu-item" onClick={close}>
              {label}
            </Link>
          ))}
          <button type="button" className="profile-menu-item" onClick={onLogout}>
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
};
