import './AppLayout.css'
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { FilmIcon } from '../auth/AuthIcons';

const navLinkClass = ({ isActive }) => `app-nav-link${isActive ? ' app-nav-link-active' : ''}`;

// Marco de las pantallas con sesión: barra superior con navegación y cierre de sesión.
export const AppLayout = () => {
  const { user, isAdmin, logout } = useAuth();

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="app-header-inner">
          <NavLink to="/" className="app-brand">
            <FilmIcon />
            <span className="app-brand-name">
              Movies<span className="app-brand-accent">Store</span>
            </span>
          </NavLink>

          <nav className="app-nav" aria-label="Principal">
            <NavLink to="/" end className={navLinkClass}>
              Inicio
            </NavLink>
            {isAdmin && (
              <NavLink to="/admin/users" className={navLinkClass}>
                Administración
              </NavLink>
            )}
          </nav>

          <div className="app-user">
            <span className="app-user-email" title={user?.email}>
              {user?.email}
            </span>
            {isAdmin && <span className="app-user-badge">Admin</span>}
            <button type="button" className="app-logout" onClick={logout}>
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
};
