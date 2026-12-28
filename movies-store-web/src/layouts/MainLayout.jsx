// src/layouts/MainLayout.jsx
import { Suspense } from 'react';
import { NavLink, Outlet, ScrollRestoration } from 'react-router-dom';
import { FilmIcon } from '@/components/Icons';
import { NavigationProgress } from '@/components/NavigationProgress';
import { PageLoader } from '@/components/PageLoader';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { ProfileMenu } from '@/features/profiles/components/ProfileMenu';
import { useProfile } from '@/features/profiles/hooks/useProfile';
import { classNames } from '@/utils/classNames';
import './MainLayout.css';

const navLinkClass = ({ isActive }) => classNames('app-nav-link', isActive && 'app-nav-link-active');

// Marco de las pantallas con sesión: barra superior con navegación y cierre de sesión.
export const MainLayout = () => {
  const { user, isAdmin, logout } = useAuth();
  const { profile } = useProfile();

  return (
    <div className="app-layout">
      <NavigationProgress />
      <ScrollRestoration />
      <header className="app-header">
        <div className="app-header-inner">
          <NavLink to="/" className="app-brand">
            <FilmIcon className="app-brand-icon" />
            <span className="app-brand-name">
              Movies<span className="app-brand-accent">Store</span>
            </span>
          </NavLink>

          <nav className="app-nav" aria-label="Principal">
            <NavLink to="/" end className={navLinkClass}>
              Inicio
            </NavLink>
            <NavLink to="/catalog" className={navLinkClass}>
              Catálogo
            </NavLink>
            {isAdmin && (
              <NavLink to="/admin/users" className={navLinkClass}>
                Administración
              </NavLink>
            )}
          </nav>

          {profile ? (
            <ProfileMenu profile={profile} onLogout={logout} />
          ) : (
            <div className="app-user">
              <span className="app-user-email" title={user?.email}>
                {user?.email}
              </span>
              {isAdmin && <span className="app-user-badge">Admin</span>}
              <button type="button" className="app-logout" onClick={logout}>
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="app-content">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};
