// src/layouts/MainLayout.jsx
import { Suspense } from 'react';
import { NavLink, Outlet, ScrollRestoration } from 'react-router-dom';
import { FilmIcon } from '@/components/Icons';
import { NavigationProgress } from '@/components/NavigationProgress';
import { PageLoader } from '@/components/PageLoader';
import { MainNav } from './MainNav';
import { UserArea } from './UserArea';
import './MainLayout.css';

// Marco de las pantallas con barra superior. Planes también lo usa sin sesión.
export const MainLayout = () => (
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

        <MainNav />
        <UserArea />
      </div>
    </header>

    <main className="app-content">
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </main>
  </div>
);
