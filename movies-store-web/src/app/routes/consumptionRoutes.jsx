// src/app/routes/consumptionRoutes.jsx
import { lazy } from 'react';
import { historyLoader, myListLoader, profilesLoader } from '../loaders/consumptionLoaders';

const HistoryPage = lazy(() => import('@/pages/HistoryPage'));
const MyListPage = lazy(() => import('@/pages/MyListPage'));
const ProfilesPage = lazy(() => import('@/pages/ProfilesPage'));

export const consumptionRoutes = [
  { path: '/my-list', element: <MyListPage />, loader: myListLoader },
  { path: '/history', element: <HistoryPage />, loader: historyLoader },
];

// Pantallas de consumidor sin barra superior.
export const fullScreenRoutes = [{ path: '/profiles', element: <ProfilesPage />, loader: profilesLoader }];
