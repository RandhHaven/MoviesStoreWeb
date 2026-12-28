// src/features/auth/components/ConsumerRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Solo consumidores. Va dentro de <PrivateRoute />. El administrador no tiene perfiles ni suscripción:
// la API le responde 403 en esos recursos.
export const ConsumerRoute = () => {
  const { isConsumer } = useAuth();

  if (!isConsumer) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
