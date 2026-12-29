// src/app/routes/adminRoutes.jsx
import { lazy } from 'react';
import { paymentsAdminLoader, plansAdminLoader, subscriptionsAdminLoader } from '../loaders/adminLoaders';

const PaymentsAdminPage = lazy(() => import('@/pages/PaymentsAdminPage'));
const PlansAdminPage = lazy(() => import('@/pages/PlansAdminPage'));
const SubscriptionsAdminPage = lazy(() => import('@/pages/SubscriptionsAdminPage'));
const UsersPage = lazy(() => import('@/pages/UsersPage'));

export const adminRoutes = [
  { path: '/admin/users', element: <UsersPage /> },
  { path: '/admin/plans', element: <PlansAdminPage />, loader: plansAdminLoader },
  { path: '/admin/subscriptions', element: <SubscriptionsAdminPage />, loader: subscriptionsAdminLoader },
  { path: '/admin/payments', element: <PaymentsAdminPage />, loader: paymentsAdminLoader },
];
