// src/features/users/utils/accountStatusActions.js
import { ACCOUNT_STATUS, ROLES } from '@/constants/accounts';

// Textos del diálogo según el estado al que pasa la cuenta.
export const STATUS_CHANGE = {
  [ACCOUNT_STATUS.BLOCKED]: {
    title: 'Bloquear cuenta',
    description:
      'El usuario no podrá iniciar sesión y su sesión actual se cerrará. Podrás reactivarla cuando se resuelva el motivo (por ejemplo, al registrar el pago).',
    confirm: 'Bloquear',
    done: 'bloqueada',
    danger: true,
  },
  [ACCOUNT_STATUS.DISABLED]: {
    title: 'Inhabilitar cuenta',
    description: 'Baja administrativa: el usuario no podrá iniciar sesión y su sesión actual se cerrará.',
    confirm: 'Inhabilitar',
    done: 'inhabilitada',
    danger: true,
  },
  [ACCOUNT_STATUS.ACTIVE]: {
    title: 'Reactivar cuenta',
    description: 'El usuario podrá volver a iniciar sesión y usar el catálogo.',
    confirm: 'Reactivar',
    done: 'reactivada',
    danger: false,
  },
};

// Estados a los que puede pasar una cuenta desde su estado actual.
const NEXT_STATUSES = {
  [ACCOUNT_STATUS.ACTIVE]: [ACCOUNT_STATUS.BLOCKED, ACCOUNT_STATUS.DISABLED],
  [ACCOUNT_STATUS.BLOCKED]: [ACCOUNT_STATUS.ACTIVE, ACCOUNT_STATUS.DISABLED],
  [ACCOUNT_STATUS.DISABLED]: [ACCOUNT_STATUS.ACTIVE],
};

// Solo se administran consumidores; ni administradores ni la cuenta propia.
const canManage = (account, currentUserId) =>
  account.id !== currentUserId &&
  account.roles.includes(ROLES.CONSUMER) &&
  !account.roles.includes(ROLES.ADMINISTRATOR);

/**
 * Acciones disponibles sobre una cuenta. Vacío si no se puede administrar.
 * @returns {{ status: number, label: string }[]}
 */
export const getAccountActions = (account, currentUserId) => {
  if (!canManage(account, currentUserId)) return [];
  return (NEXT_STATUSES[account.status] ?? []).map((status) => ({ status, label: STATUS_CHANGE[status].confirm }));
};
