// src/features/commerce/hooks/usePayPlan.js
import { useRef, useState } from 'react';
import { useApi } from '@/hooks/useApi';
import { nullIfNotFound } from '@/utils/nullIfNotFound';
import SubscriptionsService from '../services/SubscriptionsService';
import { isPaymentApplied } from '../utils/commerceRules';

const charge = (subscription, planId, payment) =>
  subscription
    ? SubscriptionsService.renewSubscription(payment)
    : SubscriptionsService.createSubscription({ planId, ...payment });

const checkPayment = async (before) =>
  isPaymentApplied(before, await nullIfNotFound(SubscriptionsService.getCurrentSubscription()));

// Sin respuesta, o con un fallo del servidor, no se sabe si el cobro se hizo.
const isUncertain = (error) => Boolean(error) && (!error.status || error.status >= 500);

/**
 * Paga el alta (subscription null) o la renovación de un plan. Si el resultado queda en duda no permite otro
 * intento hasta comprobar la suscripción, para no cobrar dos veces.
 * @param {{ planId: string, subscription: object | null, onPaid: () => void }} options
 */
export const usePayPlan = ({ planId, subscription, onPaid }) => {
  const payment = useApi(charge, [], { immediate: false });
  const check = useApi(checkPayment, [], { immediate: false });
  const [discarded, setDiscarded] = useState(false);
  const uncertain = isUncertain(payment.error) && !discarded;
  // El botón se deshabilita recién al volver a pintar: esto frena un segundo envío antes de eso.
  const inFlight = useRef(false);

  const pay = async (values) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setDiscarded(false);
    try {
      await payment.execute(subscription, planId, values);
    } catch {
      // El error lo expone useApi.
      return;
    } finally {
      inFlight.current = false;
    }
    onPaid();
  };

  const verify = async () => {
    try {
      if (await check.execute(subscription)) onPaid();
      else setDiscarded(true);
    } catch {
      // Sigue en duda: se puede volver a comprobar.
    }
  };

  return {
    pay,
    paying: payment.loading,
    error: isUncertain(payment.error) ? null : payment.error,
    uncertain,
    discarded,
    verify,
    verifying: check.loading,
    verifyFailed: Boolean(check.error),
  };
};
