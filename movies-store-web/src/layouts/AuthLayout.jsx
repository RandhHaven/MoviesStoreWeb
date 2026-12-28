// src/layouts/AuthLayout.jsx
import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { FilmIcon } from '@/components/Icons';
import { PageLoader } from '@/components/PageLoader';
import './AuthLayout.css';

const POSTERS = Array.from({ length: 28 }, (_, index) => index);
const POSTER_STYLES = 7;

// Marco de las pantallas de acceso (login, registro): muro de carteles + tarjeta con la marca.
export const AuthLayout = () => (
  <div className="auth-page">
    <div className="auth-backdrop" aria-hidden="true">
      <div className="auth-posters">
        {POSTERS.map((index) => (
          <span key={index} className={`auth-poster auth-poster-${index % POSTER_STYLES}`} />
        ))}
      </div>
      <div className="auth-overlay" />
    </div>

    <main className="auth-card">
      <div className="auth-brand-row">
        <div className="auth-brand">
          <FilmIcon className="auth-brand-icon" />
          <span className="auth-brand-name">
            Movies<span className="auth-brand-accent">Store</span>
          </span>
        </div>
      </div>

      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </main>
  </div>
);
