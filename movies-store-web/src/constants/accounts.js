// src/constants/accounts.js
// Valores de los enums de MoviesStoreApi (AccountStatus, AccountStatusReason) y roles de Identity.

export const ROLES = {
  ADMINISTRATOR: 'Administrator',
  CONSUMER: 'Consumer',
};

export const ROLE_LABELS = {
  [ROLES.ADMINISTRATOR]: 'Administrador',
  [ROLES.CONSUMER]: 'Consumidor',
};

export const ACCOUNT_STATUS = {
  ACTIVE: 1,
  BLOCKED: 2,
  DISABLED: 3,
};

export const ACCOUNT_STATUS_LABELS = {
  [ACCOUNT_STATUS.ACTIVE]: 'Activa',
  [ACCOUNT_STATUS.BLOCKED]: 'Bloqueada',
  [ACCOUNT_STATUS.DISABLED]: 'Inhabilitada',
};

export const ACCOUNT_STATUS_REASON = {
  NON_PAYMENT: 1,
  TERMS_VIOLATION: 2,
  FRAUD: 3,
  OTHER: 99,
};

export const ACCOUNT_STATUS_REASON_LABELS = {
  [ACCOUNT_STATUS_REASON.NON_PAYMENT]: 'Falta de pago',
  [ACCOUNT_STATUS_REASON.TERMS_VIOLATION]: 'Incumplimiento de términos',
  [ACCOUNT_STATUS_REASON.FRAUD]: 'Fraude',
  [ACCOUNT_STATUS_REASON.OTHER]: 'Otro motivo',
};

export const ACCOUNT_NOTE_MAX_LENGTH = 500;

// Mensaje para el usuario cuya cuenta no está activa (login rechazado o sesión cerrada por la API).
export const inactiveAccountMessage = (status, reason) => {
  const state = status === ACCOUNT_STATUS.DISABLED ? 'inhabilitada' : 'bloqueada';
  const reasonText =
    reason === ACCOUNT_STATUS_REASON.NON_PAYMENT
      ? ' por falta de pago'
      : reason === ACCOUNT_STATUS_REASON.TERMS_VIOLATION
      ? ' por incumplimiento de los términos de uso'
      : reason === ACCOUNT_STATUS_REASON.FRAUD
      ? ' por actividad sospechosa'
      : '';
  return `Tu cuenta está ${state}${reasonText}. Comunícate con soporte para reactivarla.`;
};
