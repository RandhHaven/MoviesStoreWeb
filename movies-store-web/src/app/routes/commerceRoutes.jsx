// src/app/routes/commerceRoutes.jsx
import { lazy } from 'react';
import {
  myPaymentsLoader,
  plansLoader,
  renewLoader,
  subscribeLoader,
  subscriptionLoader,
} from '../loaders/commerceLoaders';

const PlansPage = lazy(() => import('@/pages/PlansPage'));
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'));
const SubscriptionPage = lazy(() => import('@/pages/SubscriptionPage'));
const MyPaymentsPage = lazy(() => import('@/pages/MyPaymentsPage'));

// Con o sin sesión.
export const plansRoutes = [{ path: '/plans', element: <PlansPage />, loader: plansLoader }];

// Cuenta del consumidor: no necesitan un perfil elegido.
export const accountRoutes = [
  { path: '/subscribe/:planId', element: <CheckoutPage />, loader: subscribeLoader },
  { path: '/account/subscription', element: <SubscriptionPage />, loader: subscriptionLoader },
  { path: '/account/subscription/renew', element: <CheckoutPage />, loader: renewLoader },
  { path: '/account/payments', element: <MyPaymentsPage />, loader: myPaymentsLoader },
];
