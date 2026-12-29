// src/layouts/UserArea.jsx
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { ProfileMenu } from '@/features/profiles/components/ProfileMenu';
import { useProfile } from '@/features/profiles/hooks/useProfile';

// Extremo derecho de la barra: acceso para el visitante, menú del perfil activo, o la cuenta si no hay perfil.
export const UserArea = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { profile } = useProfile();
  const location = useLocation();

  if (!isAuthenticated) {
    // Tras entrar se vuelve a esta pantalla.
    const state = { from: location };
    return (
      <div className="app-user">
        <Link to="/login" state={state} className="app-nav-link">
          Iniciar sesión
        </Link>
        <Link to="/register" state={state} className="app-nav-link">
          Crear cuenta
        </Link>
      </div>
    );
  }

  if (profile) return <ProfileMenu profile={profile} onLogout={logout} />;

  return (
    <div className="app-user">
      <span className="app-user-email" title={user?.email}>
        {user?.email}
      </span>
      {isAdmin && <span className="app-user-badge">Admin</span>}
      <button type="button" className="app-logout" onClick={logout}>
        Cerrar sesión
      </button>
    </div>
  );
};
