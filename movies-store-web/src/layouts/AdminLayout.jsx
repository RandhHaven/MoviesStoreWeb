// src/layouts/AdminLayout.jsx
import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { PageLoader } from '@/components/PageLoader';
import { AdminNav } from './AdminNav';

// Pestañas de administración sobre la pantalla elegida. Va dentro de MainLayout.
export const AdminLayout = () => (
  <>
    <AdminNav />
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  </>
);
