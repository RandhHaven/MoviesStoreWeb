// src/features/commerce/hooks/usePlanQuote.js
import { useApi } from '@/hooks/useApi';
import PlansService from '../services/PlansService';

/**
 * Cotiza el plan cada vez que cambian los datos de pago. quote es null mientras no haya una cotización
 * de esos mismos datos: nunca se muestra ni se cobra el importe de la elección anterior.
 * @param {string} planId
 * @param {{ paymentMethod: string, bank: string, dues: string }} payment sin medio de pago no se cotiza
 */
export const usePlanQuote = (planId, payment) => {
  const key = JSON.stringify([planId, payment]);
  const enabled = Boolean(payment.paymentMethod);

  const { data, error, execute } = useApi(
    async (signal) => ({ key, quote: enabled ? await PlansService.getPlanQuote(planId, payment, signal) : null }),
    [key]
  );
  const quote = !error && data?.key === key ? data.quote : null;

  return {
    quote,
    loading: enabled && !quote && !error,
    error,
    retry: () => execute().catch(() => {}),
  };
};
