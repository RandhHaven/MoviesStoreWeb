// src/utils/formatMoney.js
/** Importe con el formato del navegador y la moneda indicada (código ISO 4217). */
export const formatMoney = (amount, currency) =>
  new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(amount);
