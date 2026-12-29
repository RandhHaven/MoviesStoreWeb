// src/features/commerce/hooks/useSubscription.js
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLoaderResource } from '@/hooks/useLoaderResource';

const NOTICES = {
  subscribed: 'Listo, ya tienes tu suscripción. ¡Que la disfrutes!',
  renewed: 'Renovaste tu suscripción.',
  canceled: 'Cancelaste la renovación. Conservas el acceso hasta el fin del período pagado.',
};

/** Suscripción propia cargada por subscriptionLoader (null si nunca hubo) y diálogo de cancelación. */
export const useSubscription = () => {
  const { data, reload } = useLoaderResource();
  const { state } = useLocation();
  const [notice, setNotice] = useState(NOTICES[state?.notice] ?? '');
  const [canceling, setCanceling] = useState(false);

  const handleCanceled = () => {
    setCanceling(false);
    setNotice(NOTICES.canceled);
    reload();
  };

  return {
    subscription: data?.subscription ?? null,
    notice,
    dismissNotice: () => setNotice(''),
    canceling,
    openCancel: () => setCanceling(true),
    closeCancel: () => setCanceling(false),
    handleCanceled,
  };
};
