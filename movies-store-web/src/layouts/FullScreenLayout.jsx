// src/layouts/FullScreenLayout.jsx
import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { NavigationProgress } from '@/components/NavigationProgress';
import { PageLoader } from '@/components/PageLoader';
import './FullScreenLayout.css';

// Marco de las pantallas con sesión que ocupan todo el espacio, sin barra superior (perfiles, reproductor).
export const FullScreenLayout = () => (
  <main className="full-screen-layout">
    <NavigationProgress />
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  </main>
);
