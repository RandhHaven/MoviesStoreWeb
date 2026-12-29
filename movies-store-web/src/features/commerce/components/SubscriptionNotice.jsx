// src/features/commerce/components/SubscriptionNotice.jsx
import { ButtonLink } from '@/components/ButtonLink';
import './SubscriptionNotice.css';

/** Aviso de Inicio para la cuenta sin suscripción vigente. */
export const SubscriptionNotice = () => (
  <aside className="subscription-notice">
    <span>No tienes una suscripción vigente.</span>
    <ButtonLink to="/plans" variant="primary">
      Ver planes
    </ButtonLink>
  </aside>
);
