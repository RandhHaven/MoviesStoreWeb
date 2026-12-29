// src/constants/commerce.js
// Valores de los enums de MoviesStoreApi (CommerceEnums) y límites de los planes.

export const SUBSCRIPTION_STATUS = {
  ACTIVE: 1,
  // No se renueva: el acceso sigue hasta el fin del período pagado.
  CANCELED: 2,
};

export const PAYMENT_STATUS = {
  APPROVED: 1,
  REJECTED: 2,
};

export const PAYMENT_STATUS_LABELS = {
  [PAYMENT_STATUS.APPROVED]: 'Aprobado',
  [PAYMENT_STATUS.REJECTED]: 'Rechazado',
};

// Duración en meses del período de un plan.
export const BILLING_PERIOD_LABELS = {
  1: '1 mes',
  3: '3 meses',
  6: '6 meses',
  12: '12 meses',
};

// Cuotas que se ofrecen al pagar. Si el medio no las admite, lo avisa la cotización.
export const DUES_LABELS = {
  1: '1 cuota',
  3: '3 cuotas',
  6: '6 cuotas',
  12: '12 cuotas',
};

export const PLAN_MAX_PROFILES = 5;
