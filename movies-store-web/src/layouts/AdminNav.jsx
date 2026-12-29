// src/layouts/AdminNav.jsx
import { NavLink } from 'react-router-dom';
import { classNames } from '@/utils/classNames';
import './AdminNav.css';

const TABS = [
  { to: '/admin/users', label: 'Cuentas' },
  { to: '/admin/plans', label: 'Planes' },
  { to: '/admin/subscriptions', label: 'Suscripciones' },
  { to: '/admin/payments', label: 'Pagos' },
];

const tabClass = ({ isActive }) => classNames('admin-nav-tab', isActive && 'admin-nav-tab-active');

export const AdminNav = () => (
  <nav className="admin-nav" aria-label="Administración">
    {TABS.map(({ to, label }) => (
      <NavLink key={to} to={to} className={tabClass}>
        {label}
      </NavLink>
    ))}
  </nav>
);
