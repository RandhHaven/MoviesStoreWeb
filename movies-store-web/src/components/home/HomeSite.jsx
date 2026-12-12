import './HomeSite.css'
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const HomeSite = () => {
  const { user, isAdmin } = useAuth();
  const displayName = user?.userName || user?.email;

  return (
    <div className="home-site">
      <h2>Bienvenido{displayName ? `, ${displayName}` : ''}</h2>
      <p className="home-site-text">Muy pronto encontrarás aquí el catálogo de películas y series.</p>
      {isAdmin && (
        <Link to="/admin/users" className="home-site-link">
          Administrar cuentas de usuario
        </Link>
      )}
    </div>
  );
}

export default HomeSite;
