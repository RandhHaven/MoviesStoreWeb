// src/features/auth/components/AdminRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Solo administradores. Va dentro de <PrivateRoute />, que ya exige sesión iniciada.
// Es una ayuda de navegación: la API vuelve a comprobar el rol en cada petición.
export const AdminRoute = () => {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
