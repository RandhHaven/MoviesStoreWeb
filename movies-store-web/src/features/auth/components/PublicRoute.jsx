// src/features/auth/components/PublicRoute.jsx
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Pantallas de acceso (login, registro): con sesión iniciada no tiene sentido mostrarlas.
// También resuelve la navegación tras iniciar sesión: vuelve a la ruta que pidió PrivateRoute, con sus filtros, o al inicio.
export const PublicRoute = () => {
  const { isAuthenticated } = useAuth();
  const { state } = useLocation();

  if (isAuthenticated) {
    const { pathname = '/', search = '' } = state?.from ?? {};
    return <Navigate to={{ pathname, search }} replace />;
  }

  return <Outlet />;
};
