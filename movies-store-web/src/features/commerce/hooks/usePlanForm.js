// src/features/commerce/hooks/usePlanForm.js
import { useState } from 'react';
import { useForm } from '@/hooks/useForm';
import { toPlanRequest, toPlanValues, validatePlan } from '../utils/planForm';
import { useSavePlan } from './useSavePlan';

/**
 * Formulario de alta (plan null) y edición de un plan.
 * @param {{ plan: object | null, onSaved: (name: string) => void }} options
 */
export const usePlanForm = ({ plan, onSaved }) => {
  const { values, handleChange } = useForm(toPlanValues(plan));
  const { savePlan, loading, fieldErrors, message } = useSavePlan();
  const [submitted, setSubmitted] = useState(false);
  const errors = validatePlan(values);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;

    try {
      const request = toPlanRequest(values, plan);
      await savePlan(plan?.id ?? null, request);
      onSaved(request.name);
    } catch {
      // Los errores los expone useSavePlan.
    }
  };

  return { values, errors: submitted ? { ...fieldErrors, ...errors } : {}, message, loading, handleChange, handleSubmit };
};
