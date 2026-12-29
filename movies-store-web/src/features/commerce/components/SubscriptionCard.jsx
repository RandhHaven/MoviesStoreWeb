// src/features/commerce/components/SubscriptionCard.jsx
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { ButtonLink } from '@/components/ButtonLink';
import { formatDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';
import { SUBSCRIPTION_STATE, periodText, planFeatures, subscriptionState } from '../utils/commerceRules';
import { SubscriptionBadge } from './SubscriptionBadge';
import './SubscriptionCard.css';

const { CURRENT, CANCELED, EXPIRED } = SUBSCRIPTION_STATE;

const DATE_TEXTS = {
  [CURRENT]: (start, end) => `Desde ${start} · Acceso hasta ${end}`,
  [CANCELED]: (start, end) => `Desde ${start} · Tu acceso sigue hasta ${end}`,
  [EXPIRED]: (start, end) => `Tu suscripción venció el ${end}`,
};

/** Suscripción propia, vigente o vencida, con las acciones que admite su estado. */
export const SubscriptionCard = ({ subscription, onCancel }) => {
  const { plan, startDate, currentPeriodEnd } = subscription;
  const state = subscriptionState(subscription);

  return (
    <article className="subscription-card">
      <header className="subscription-card-header">
        <h2 className="subscription-card-plan">{plan.name}</h2>
        <SubscriptionBadge subscription={subscription} />
      </header>
      <p className="subscription-card-text">
        {[`${formatMoney(plan.price, plan.currency)} ${periodText(plan)}`, ...planFeatures(plan)].join(' · ')}
      </p>
      <p className="subscription-card-text">{DATE_TEXTS[state](formatDate(startDate), formatDate(currentPeriodEnd))}</p>
      {!plan.active && (
        <p className="subscription-card-text">
          Este plan ya no se ofrece, así que no se puede renovar.
          {state !== EXPIRED && ' Cuando venza podrás elegir otro.'}
        </p>
      )}

      <div className="subscription-card-actions">
        {plan.active && (
          <ButtonLink to="/account/subscription/renew" variant="danger">
            Renovar
          </ButtonLink>
        )}
        {(state === EXPIRED || !plan.active) && <ButtonLink to="/plans">Ver planes</ButtonLink>}
        {state === CURRENT && <Button onClick={onCancel}>Cancelar renovación</Button>}
        <Link to="/account/payments" className="subscription-card-link">
          Mis pagos
        </Link>
      </div>
    </article>
  );
};
