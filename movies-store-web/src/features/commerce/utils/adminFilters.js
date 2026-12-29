// src/features/commerce/utils/adminFilters.js

// Filtros de administración en la URL. Los usan los loaders y los hooks de cada pantalla.
export const SUBSCRIPTION_FILTERS = { search: '', planId: '', onlyCurrent: 'true' };
export const PAYMENT_FILTERS = { status: '', from: '', to: '', accountId: '' };

export const SUBSCRIPTION_SEARCH_MAX_LENGTH = 200;

/** Fechas aaaa-mm-dd: se comparan como texto. */
export const isInvalidRange = ({ from, to }) => Boolean(from && to && from > to);

export const accountPaymentsPath = (accountId) => `/admin/payments?accountId=${encodeURIComponent(accountId)}`;

/** Id de cuenta abreviado, para cuando no se conoce el correo. */
export const shortAccountId = (accountId) => `${accountId.slice(0, 8)}…`;
