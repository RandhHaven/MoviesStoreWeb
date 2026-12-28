// src/app/routes/catalogRoutes.jsx
import { lazy } from 'react';

const HomePage = lazy(() => import('@/pages/HomePage'));

export const catalogRoutes = [{ path: '/', element: <HomePage /> }];
