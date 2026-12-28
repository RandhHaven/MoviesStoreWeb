// src/app/routes/adminRoutes.jsx
import { lazy } from 'react';

const UsersPage = lazy(() => import('@/pages/UsersPage'));

export const adminRoutes = [{ path: '/admin/users', element: <UsersPage /> }];
