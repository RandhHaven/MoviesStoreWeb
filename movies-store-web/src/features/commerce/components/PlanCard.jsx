// src/features/commerce/components/PlanCard.jsx
import { Badge } from '@/components/Badge';
import { ButtonLink } from '@/components/ButtonLink';
import { classNames } from '@/utils/classNames';
import { formatMoney } from '@/utils/formatMoney';
import { periodText, planFeatures } from '../utils/commerceRules';
import './PlanCard.css';

/** Plan con su precio. current marca el contratado; canSubscribe muestra el botón de alta. */
export const PlanCard = ({ plan, current = false, canSubscribe = false }) => (
  <article className={classNames('plan-card', current && 'plan-card-current')}>
    <h2 className="plan-card-name">{plan.name}</h2>
    <p className="plan-card-price">
      <strong>{formatMoney(plan.price, plan.currency)}</strong> {periodText(plan)}
    </p>
    {plan.description && <p className="plan-card-description">{plan.description}</p>}
    <ul className="plan-card-features">
      {planFeatures(plan).map((feature) => (
        <li key={feature}>{feature}</li>
      ))}
    </ul>
    {current && <Badge variant="accent">Tu plan</Badge>}
    {canSubscribe && (
      <ButtonLink to={`/subscribe/${encodeURIComponent(plan.id)}`} variant="danger">
        Suscribirme
      </ButtonLink>
    )}
  </article>
);
