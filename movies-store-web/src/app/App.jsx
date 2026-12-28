// src/app/App.jsx
import { RouterProvider } from 'react-router-dom';
import { PageLoader } from '@/components/PageLoader';
import { AuthProvider } from '@/features/auth/context/AuthProvider';
import { router } from './router';

// Composición global: sesión + rutas.
export const App = () => (
  <AuthProvider>
    <RouterProvider router={router} fallbackElement={<PageLoader />} />
  </AuthProvider>
);
