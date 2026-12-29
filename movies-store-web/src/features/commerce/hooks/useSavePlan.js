// src/features/commerce/hooks/useSavePlan.js
import { useApi } from '@/hooks/useApi';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import { apiFieldErrors } from '@/utils/apiFieldErrors';
import PlansService from '../services/PlansService';

const save = (id, plan) => (id ? PlansService.updatePlan(id, plan) : PlansService.createPlan(plan));

const generalMessage = (error, fieldErrors) => {
  if (!error) return '';
  if (error.status === 404) return 'El plan ya no existe.';
  if (Object.keys(fieldErrors).length > 0) return 'Revisa los datos del plan.';
  return apiErrorMessage(error, 'No se pudo guardar el plan. Inténtalo de nuevo.');
};

// Crea (id null) o edita un plan: savePlan(id, plan).
export const useSavePlan = () => {
  const { loading, error, execute } = useApi(save, [], { immediate: false });
  const fieldErrors = apiFieldErrors(error);

  return { savePlan: execute, loading, fieldErrors, message: generalMessage(error, fieldErrors) };
};
