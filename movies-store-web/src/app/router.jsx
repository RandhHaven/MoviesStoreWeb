// src/app/router.jsx
import { Navigate, createBrowserRouter } from 'react-router-dom';
import { RouteError } from '@/components/RouteError';
import { AdminRoute } from '@/features/auth/components/AdminRoute';
import { ConsumerRoute } from '@/features/auth/components/ConsumerRoute';
import { PrivateRoute } from '@/features/auth/components/PrivateRoute';
import { PublicRoute } from '@/features/auth/components/PublicRoute';
import { AdminLayout } from '@/layouts/AdminLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { FullScreenLayout } from '@/layouts/FullScreenLayout';
import { MainLayout } from '@/layouts/MainLayout';
import { adminRoutes } from './routes/adminRoutes';
import { authRoutes } from './routes/authRoutes';
import { catalogRoutes } from './routes/catalogRoutes';
import { accountRoutes, plansRoutes } from './routes/commerceRoutes';
import { consumptionRoutes, fullScreenRoutes } from './routes/consumptionRoutes';

// Solo ensambla guardas y layouts: cada área define sus páginas en ./routes y sus datos en ./loaders.
export const router = createBrowserRouter([
  {
    errorElement: <RouteError />,
    children: [
      {
        element: <PublicRoute />,
        children: [{ element: <AuthLayout />, children: authRoutes }],
      },
      {
        element: <MainLayout />,
        children: [{ errorElement: <RouteError />, children: plansRoutes }],
      },
      {
        element: <PrivateRoute />,
        children: [
          {
            element: <MainLayout />,
            children: [
              {
                // Un error en una página se muestra dentro del layout: la navegación sigue disponible.
                errorElement: <RouteError />,
                children: [
                  ...catalogRoutes,
                  { element: <ConsumerRoute />, children: [...consumptionRoutes, ...accountRoutes] },
                  {
                    element: <AdminRoute />,
                    children: [
                      { path: '/admin', element: <Navigate to="/admin/users" replace /> },
                      {
                        element: <AdminLayout />,
                        children: [{ errorElement: <RouteError />, children: adminRoutes }],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            element: <ConsumerRoute />,
            children: [{ element: <FullScreenLayout />, children: fullScreenRoutes }],
          },
        ],
      },
      { path: '/users', element: <Navigate to="/admin/users" replace /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
