// src/app/loaders/commerceLoaders.js
import { redirect } from 'react-router-dom';
import { ROLES } from '@/constants/accounts';
import BanksService from '@/features/commerce/services/BanksService';
import PaymentMethodsService from '@/features/commerce/services/PaymentMethodsService';
import PaymentsService from '@/features/commerce/services/PaymentsService';
import PlansService from '@/features/commerce/services/PlansService';
import SubscriptionsService from '@/features/commerce/services/SubscriptionsService';
import { nullIfNotFound } from '@/utils/nullIfNotFound';
import { readRequestFilters } from '@/utils/queryFilters';
import { optional } from './optional';
import { withOptionalSession, withRole } from './withSession';

const SUBSCRIPTION_PATH = '/account/subscription';

// null si la cuenta nunca se suscribió.
const getSubscription = (signal) => nullIfNotFound(SubscriptionsService.getCurrentSubscription(signal));

/** Suscripción propia como dato secundario: además, undefined si no se pudo cargar. */
export const getOptionalSubscription = (signal) => optional(getSubscription(signal));

const getPaymentOptions = async (signal) => {
  const [{ list: paymentMethods }, { list: banks }] = await Promise.all([
    PaymentMethodsService.getPaymentMethods(signal),
    // El banco es opcional al pagar: sin la lista, el campo no se muestra.
    optional(BanksService.getBanks(signal), { list: [] }),
  ]);
  return { paymentMethods, banks: banks.filter(({ active }) => active) };
};

export const plansLoader = withOptionalSession(async ({ request: { signal }, user }) => {
  const [{ list: plans }, subscription] = await Promise.all([
    PlansService.getPlans({ onlyActive: true }, signal),
    user?.roles.includes(ROLES.CONSUMER) ? getOptionalSubscription(signal) : null,
  ]);
  return { plans, subscription };
});

export const subscribeLoader = withRole(ROLES.CONSUMER, async ({ request: { signal }, params }) => {
  const [current, plan, options] = await Promise.all([
    getSubscription(signal),
    PlansService.getPlanById(params.planId, signal),
    getPaymentOptions(signal),
  ]);
  // Con una suscripción vigente la API rechaza el alta (RN-14).
  if (current?.isCurrent) return redirect(SUBSCRIPTION_PATH);
  return { plan, subscription: null, ...options };
});

export const renewLoader = withRole(ROLES.CONSUMER, async ({ request: { signal } }) => {
  const [subscription, options] = await Promise.all([getSubscription(signal), getPaymentOptions(signal)]);
  // Sin suscripción, o con un plan que ya no se ofrece, no hay nada que renovar: esa pantalla lo explica.
  if (!subscription?.plan.active) return redirect(SUBSCRIPTION_PATH);
  return { plan: subscription.plan, subscription, ...options };
});

export const subscriptionLoader = withRole(ROLES.CONSUMER, async ({ request }) => ({
  subscription: await getSubscription(request.signal),
}));

export const myPaymentsLoader = withRole(ROLES.CONSUMER, ({ request }) => {
  const { pageNumber } = readRequestFilters(request);
  return PaymentsService.getMyPayments({ pageNumber }, request.signal);
});
