// src/features/commerce/hooks/useCheckout.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from '@/hooks/useForm';
import { useLoaderResource } from '@/hooks/useLoaderResource';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import { apiFieldErrors } from '@/utils/apiFieldErrors';
import { usePayPlan } from './usePayPlan';
import { usePlanQuote } from './usePlanQuote';

const INITIAL_VALUES = { paymentMethod: '', bank: '', dues: '1' };
const FORM_FIELDS = Object.keys(INITIAL_VALUES);
const SUBSCRIPTION_PATH = '/account/subscription';

const toOptions = (items = []) => Object.fromEntries(items.map(({ code, description }) => [code, description]));

const generalMessage = (error, fieldErrors) => {
  if (!error) return '';
  const others = Object.keys(fieldErrors).filter((field) => !FORM_FIELDS.includes(field));
  if (others.length > 0) return others.map((field) => fieldErrors[field]).join(' ');
  if (Object.keys(fieldErrors).length > 0) return '';
  return apiErrorMessage(error, 'No se pudo completar la operación. Inténtalo de nuevo.');
};

/** Pago de un plan: alta o, si el loader trae la suscripción, renovación. */
export const useCheckout = () => {
  const { data } = useLoaderResource();
  const { plan = null, subscription = null, paymentMethods, banks } = data ?? {};
  const navigate = useNavigate();
  const { values, handleChange } = useForm(INITIAL_VALUES);
  const [attempt, setAttempt] = useState(null);

  const quotation = usePlanQuote(plan?.id, values);
  const { pay, error: payError, ...payment } = usePayPlan({
    planId: plan?.id,
    subscription,
    onPaid: () =>
      navigate(SUBSCRIPTION_PATH, { replace: true, state: { notice: subscription ? 'renewed' : 'subscribed' } }),
  });

  // El rechazo de un pago deja de mostrarse al elegir otros datos.
  const error = quotation.error ?? (attempt === values ? payError : null);
  const fieldErrors = apiFieldErrors(error);
  const busy = payment.paying || payment.uncertain;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!quotation.quote || busy) return;
    setAttempt(values);
    pay({ ...values, bank: values.bank || null, dues: Number(values.dues) });
  };

  return {
    plan,
    subscription,
    backTo: subscription ? SUBSCRIPTION_PATH : '/plans',
    values,
    errors: fieldErrors,
    message: generalMessage(error, fieldErrors),
    methodOptions: toOptions(paymentMethods),
    bankOptions: toOptions(banks),
    quotation,
    payment,
    busy,
    handleChange,
    handleSubmit,
  };
};
