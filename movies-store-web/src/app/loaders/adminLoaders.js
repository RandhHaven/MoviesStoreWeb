// src/app/loaders/adminLoaders.js
import { ROLES } from '@/constants/accounts';
import PaymentsService from '@/features/commerce/services/PaymentsService';
import PlansService from '@/features/commerce/services/PlansService';
import SubscriptionsService from '@/features/commerce/services/SubscriptionsService';
import { PAYMENT_FILTERS, SUBSCRIPTION_FILTERS, isInvalidRange } from '@/features/commerce/utils/adminFilters';
import UsersService from '@/features/users/services/UsersService';
import { readRequestFilters } from '@/utils/queryFilters';
import { optional } from './optional';
import { withRole } from './withSession';

const NO_PAYMENTS = { items: [], totalCount: 0, totalPages: 0 };

export const plansAdminLoader = withRole(ROLES.ADMINISTRATOR, async ({ request }) => {
  const { list: plans } = await PlansService.getPlans({}, request.signal);
  return { plans };
});

export const subscriptionsAdminLoader = withRole(ROLES.ADMINISTRATOR, async ({ request }) => {
  const { filters, pageNumber } = readRequestFilters(request, SUBSCRIPTION_FILTERS);
  const [subscriptions, plans] = await Promise.all([
    SubscriptionsService.getSubscriptions({ ...filters, pageNumber }, request.signal),
    // Solo llena el filtro por plan.
    optional(PlansService.getPlans({}, request.signal), { list: [] }),
  ]);
  return { subscriptions, plans: plans.list };
});

export const paymentsAdminLoader = withRole(ROLES.ADMINISTRATOR, async ({ request }) => {
  const { filters, pageNumber } = readRequestFilters(request, PAYMENT_FILTERS);
  const [payments, account] = await Promise.all([
    // La API rechaza un rango al revés: la pantalla lo explica sin consultarla.
    isInvalidRange(filters) ? NO_PAYMENTS : PaymentsService.getPayments({ ...filters, pageNumber }, request.signal),
    // El pago trae solo el id de la cuenta: el correo se pide para mostrar el filtro.
    filters.accountId ? optional(UsersService.getUserById(filters.accountId, request.signal), null) : null,
  ]);
  return { payments, account };
});
