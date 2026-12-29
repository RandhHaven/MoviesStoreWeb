// src/layouts/MainNav.jsx
import { NavLink } from 'react-router-dom';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useProfile } from '@/features/profiles/hooks/useProfile';
import { classNames } from '@/utils/classNames';

const navLinkClass = ({ isActive }) => classNames('app-nav-link', isActive && 'app-nav-link-active');

// Enlaces de la barra superior según quién mira: visitante, consumidor o administrador.
export const MainNav = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  const { profile } = useProfile();

  const links = [
    isAuthenticated && { to: '/', label: 'Inicio', end: true },
    isAuthenticated && { to: '/catalog', label: 'Catálogo' },
    profile && { to: '/my-list', label: 'Mi lista' },
    !isAdmin && { to: '/plans', label: 'Planes' },
    isAdmin && { to: '/admin/users', label: 'Administración' },
  ].filter(Boolean);

  return (
    <nav className="app-nav" aria-label="Principal">
      {links.map(({ to, label, end = false }) => (
        <NavLink key={to} to={to} end={end} className={navLinkClass}>
          {label}
        </NavLink>
      ))}
    </nav>
  );
};
