// src/app/routes/catalogRoutes.jsx
import { lazy } from 'react';
import { catalogLoader, homeLoader, movieLoader, seriesLoader } from '../loaders/catalogLoaders';

const HomePage = lazy(() => import('@/pages/HomePage'));
const CatalogPage = lazy(() => import('@/pages/CatalogPage'));
const MoviePage = lazy(() => import('@/pages/MoviePage'));
const SeriesPage = lazy(() => import('@/pages/SeriesPage'));

export const catalogRoutes = [
  { path: '/', element: <HomePage />, loader: homeLoader },
  { path: '/catalog', element: <CatalogPage />, loader: catalogLoader },
  { path: '/movies/:movieId', element: <MoviePage />, loader: movieLoader },
  { path: '/series/:seriesId', element: <SeriesPage />, loader: seriesLoader },
];
