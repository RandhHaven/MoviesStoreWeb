// src/app/routes/consumptionRoutes.jsx
import { lazy } from 'react';
import { historyLoader, myListLoader, profilesLoader, watchLoader } from '../loaders/consumptionLoaders';

const HistoryPage = lazy(() => import('@/pages/HistoryPage'));
const MyListPage = lazy(() => import('@/pages/MyListPage'));
const ProfilesPage = lazy(() => import('@/pages/ProfilesPage'));
const WatchPage = lazy(() => import('@/pages/WatchPage'));

export const consumptionRoutes = [
  { path: '/my-list', element: <MyListPage />, loader: myListLoader },
  { path: '/history', element: <HistoryPage />, loader: historyLoader },
];

// Pantallas de consumidor sin barra superior.
export const fullScreenRoutes = [
  { path: '/profiles', element: <ProfilesPage />, loader: profilesLoader },
  { path: '/watch/movies/:movieId', element: <WatchPage />, loader: watchLoader },
  { path: '/watch/episodes/:episodeId', element: <WatchPage />, loader: watchLoader },
];
