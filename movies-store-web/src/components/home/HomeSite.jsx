import './HomeSite.css'
import React from 'react';
import { useAuth } from '../../hooks/useAuth';

export const HomeSite = () => {
  const { user, logout } = useAuth();
  const displayName = user?.userName || user?.email;

  return (
    <div className="home-site">
      <h2>Bienvenido{displayName ? `, ${displayName}` : ''}</h2>
      {user?.email && user.email !== displayName && <p className="home-site-email">{user.email}</p>}
      <button type="button" className="home-site-logout" onClick={logout}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default HomeSite;
