// src/features/commerce/hooks/usePlans.js
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useLoaderResource } from '@/hooks/useLoaderResource';

/** Planes cargados por plansLoader. Solo el consumidor tiene suscripción; el administrador no contrata. */
export const usePlans = () => {
  const { data } = useLoaderResource();
  const { isAuthenticated, isConsumer } = useAuth();
  // La pantalla sigue abierta al cerrar sesión: sin este control mostraría la suscripción anterior.
  const subscription = isConsumer && data?.subscription?.isCurrent ? data.subscription : null;

  return {
    plans: data?.plans ?? [],
    subscription,
    canSubscribe: !subscription && (isConsumer || !isAuthenticated),
  };
};
