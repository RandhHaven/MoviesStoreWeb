import './AuthLayout.css'
import React from 'react';
import { FilmIcon } from './AuthIcons';

const POSTER_COUNT = 28;

// Maqueta de las pantallas de acceso (login, registro): muro de carteles + tarjeta.
export const AuthLayout = ({ title, subtitle, children, footer }) => (
  <div className="auth-page">
    <div className="auth-backdrop" aria-hidden="true">
      <div className="auth-posters">
        {Array.from({ length: POSTER_COUNT }, (_, index) => (
          <span key={index} className={`auth-poster auth-poster-${index % 7}`} />
        ))}
      </div>
      <div className="auth-overlay" />
    </div>

    <main className="auth-card">
      <header className="auth-header">
        <div className="auth-brand">
          <FilmIcon />
          <span className="auth-brand-name">
            Movies<span className="auth-brand-accent">Store</span>
          </span>
        </div>
        <h1 className="auth-title">{title}</h1>
        {subtitle && <p className="auth-subtitle">{subtitle}</p>}
      </header>

      {children}

      {footer && <footer className="auth-footer">{footer}</footer>}
    </main>
  </div>
);
