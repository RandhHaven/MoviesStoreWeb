// src/app/router.jsx
import { Navigate, createBrowserRouter } from 'react-router-dom';
import { RouteError } from '@/components/RouteError';
import { AdminRoute } from '@/features/auth/components/AdminRoute';
import { PrivateRoute } from '@/features/auth/components/PrivateRoute';
import { PublicRoute } from '@/features/auth/components/PublicRoute';
import { AuthLayout } from '@/layouts/AuthLayout';
import { MainLayout } from '@/layouts/MainLayout';
import { adminRoutes } from './routes/adminRoutes';
import { authRoutes } from './routes/authRoutes';
import { catalogRoutes } from './routes/catalogRoutes';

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
        element: <PrivateRoute />,
        children: [
          {
            element: <MainLayout />,
            children: [
              {
                // Un error en una página se muestra dentro del layout: la navegación sigue disponible.
                errorElement: <RouteError />,
                children: [...catalogRoutes, { element: <AdminRoute />, children: adminRoutes }],
              },
            ],
          },
        ],
      },
      { path: '/users', element: <Navigate to="/admin/users" replace /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
