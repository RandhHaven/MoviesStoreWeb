// src/features/commerce/components/SubscriptionBadge.jsx
import { Badge } from '@/components/Badge';
import { SUBSCRIPTION_STATE, subscriptionState } from '../utils/commerceRules';

const BADGES = {
  [SUBSCRIPTION_STATE.CURRENT]: { variant: 'success', label: 'Vigente' },
  [SUBSCRIPTION_STATE.CANCELED]: { variant: 'accent', label: 'Renovación cancelada' },
  [SUBSCRIPTION_STATE.EXPIRED]: { variant: 'danger', label: 'Vencida' },
};

export const SubscriptionBadge = ({ subscription }) => {
  const { variant, label } = BADGES[subscriptionState(subscription)];
  return <Badge variant={variant}>{label}</Badge>;
};
