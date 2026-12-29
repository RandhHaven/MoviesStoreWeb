// src/features/commerce/hooks/useSetPlanActive.js
import { useApi } from '@/hooks/useApi';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import PlansService from '../services/PlansService';

// El PUT reemplaza todos los campos: se parte del plan actual para no deshacer lo que otro administrador cambió.
const setActive = async (id, active) => {
  const plan = await PlansService.getPlanById(id);
  return PlansService.updatePlan(id, { ...plan, active });
};

const errorMessage = (error) => {
  if (!error) return '';
  if (error.status === 404) return 'El plan ya no existe.';
  return apiErrorMessage(error, 'No se pudo cambiar el estado del plan. Inténtalo de nuevo.');
};

export const useSetPlanActive = () => {
  const { loading, error, execute } = useApi(setActive, [], { immediate: false });

  return { setPlanActive: execute, loading, message: errorMessage(error) };
};
