// src/features/commerce/hooks/useDeletePlan.js
import { useApi } from '@/hooks/useApi';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import { nullIfNotFound } from '@/utils/nullIfNotFound';
import PlansService from '../services/PlansService';

// Si el plan ya no existe (404) el resultado es el buscado: no es un error.
const remove = (id) => nullIfNotFound(PlansService.deletePlan(id));

/** Borra un plan. inUse: la API lo rechazó porque tiene suscripciones o pagos (RN-13). */
export const useDeletePlan = () => {
  const { loading, error, execute } = useApi(remove, [], { immediate: false });
  const inUse = error?.status === 400;

  return {
    deletePlan: execute,
    loading,
    inUse,
    message: error && !inUse ? apiErrorMessage(error, 'No se pudo borrar el plan. Inténtalo de nuevo.') : '',
  };
};
