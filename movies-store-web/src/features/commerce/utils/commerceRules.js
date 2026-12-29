// src/features/commerce/utils/commerceRules.js
import { SUBSCRIPTION_STATUS } from '@/constants/commerce';
import { MEDIA_QUALITY_LABELS } from '@/constants/catalog';

export const SUBSCRIPTION_STATE = {
  CURRENT: 'current',
  // Vigente, pero no se renueva.
  CANCELED: 'canceled',
  EXPIRED: 'expired',
};

/** Estado que ve el usuario: vencida pesa más que cancelada. */
export const subscriptionState = ({ isCurrent, status }) => {
  if (!isCurrent) return SUBSCRIPTION_STATE.EXPIRED;
  return status === SUBSCRIPTION_STATUS.CANCELED ? SUBSCRIPTION_STATE.CANCELED : SUBSCRIPTION_STATE.CURRENT;
};

/** "por mes", "cada 3 meses". */
export const periodText = ({ billingPeriodMonths }) =>
  billingPeriodMonths === 1 ? 'por mes' : `cada ${billingPeriodMonths} meses`;

export const planFeatures = ({ maxQuality, maxProfiles }) => [
  `Calidad ${MEDIA_QUALITY_LABELS[maxQuality]}`,
  maxProfiles === 1 ? '1 perfil' : `${maxProfiles} perfiles`,
];

// Como AddMonths de .NET: si el mes de destino es más corto, su último día.
const addMonths = (date, months) => {
  const lastDay = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate();
  return new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), lastDay));
};

/** Fin del acceso tras renovar: suma un período al fin vigente o, si ya venció, a hoy (RN-19). */
export const renewedPeriodEnd = ({ isCurrent, currentPeriodEnd, plan }) =>
  addMonths(isCurrent ? new Date(currentPeriodEnd) : new Date(), plan.billingPeriodMonths);

/** Compara la suscripción de antes de pagar (null en el alta) con la actual, para saber si el cobro se registró. */
export const isPaymentApplied = (before, now) => {
  if (!now) return false;
  return before ? new Date(now.currentPeriodEnd) > new Date(before.currentPeriodEnd) : now.isCurrent;
};
