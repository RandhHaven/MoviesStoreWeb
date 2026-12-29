// src/features/commerce/utils/planForm.js
import { MEDIA_QUALITY } from '@/constants/catalog';
import { PLAN_MAX_PROFILES } from '@/constants/commerce';

// Límites de la API (PlanCommandValidator).
export const PLAN_CODE_MAX_LENGTH = 20;
export const PLAN_NAME_MAX_LENGTH = 100;
export const PLAN_DESCRIPTION_MAX_LENGTH = 500;

export const MAX_PROFILES_LABELS = Object.fromEntries(
  Array.from({ length: PLAN_MAX_PROFILES }, (_, index) => [index + 1, String(index + 1)])
);

/** Valores iniciales del formulario: los del plan que se edita o los de uno nuevo. */
export const toPlanValues = (plan) => ({
  code: plan?.code ?? '',
  name: plan?.name ?? '',
  description: plan?.description ?? '',
  price: String(plan?.price ?? ''),
  currency: plan?.currency ?? 'ARS',
  billingPeriodMonths: String(plan?.billingPeriodMonths ?? 1),
  maxQuality: String(plan?.maxQuality ?? MEDIA_QUALITY.HD),
  maxProfiles: String(plan?.maxProfiles ?? 1),
  active: plan?.active ?? true,
});

/**
 * Cuerpo de la petición. El PUT reemplaza todos los campos: la categoría, que el formulario no muestra,
 * se reenvía como llegó para no perderla.
 */
export const toPlanRequest = (values, plan) => ({
  code: values.code.trim(),
  name: values.name.trim(),
  description: values.description.trim() || null,
  price: Number(values.price),
  currency: values.currency.trim().toUpperCase(),
  billingPeriodMonths: Number(values.billingPeriodMonths),
  maxQuality: Number(values.maxQuality),
  maxProfiles: Number(values.maxProfiles),
  productCategoryId: plan?.productCategoryId ?? null,
  active: values.active,
});

/** @returns {{ code?: string, name?: string, price?: string, currency?: string }} errores por campo */
export const validatePlan = ({ code, name, price, currency }) => {
  const errors = {};
  if (!code.trim()) errors.code = 'Ingresa un código.';
  if (!name.trim()) errors.name = 'Ingresa un nombre.';
  if (!(Number(price) > 0)) errors.price = 'Ingresa un precio mayor que cero.';
  else if (!/^\d+(\.\d{1,2})?$/.test(price)) errors.price = 'Usa hasta dos decimales.';
  if (!/^[a-z]{3}$/i.test(currency.trim())) errors.currency = 'Usa el código de tres letras, como ARS.';
  return errors;
};
