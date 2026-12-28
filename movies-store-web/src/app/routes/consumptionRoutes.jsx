// src/app/routes/consumptionRoutes.jsx
import { lazy } from 'react';
import { profilesLoader } from '../loaders/consumptionLoaders';

const ProfilesPage = lazy(() => import('@/pages/ProfilesPage'));

// Pantallas de consumidor sin barra superior.
export const fullScreenRoutes = [{ path: '/profiles', element: <ProfilesPage />, loader: profilesLoader }];
