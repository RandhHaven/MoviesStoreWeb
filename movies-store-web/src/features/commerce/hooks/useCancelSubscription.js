// src/features/commerce/hooks/useCancelSubscription.js
import { useApi } from '@/hooks/useApi';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import SubscriptionsService from '../services/SubscriptionsService';

export const useCancelSubscription = () => {
  const { loading, error, execute } = useApi(SubscriptionsService.cancelSubscription, [], { immediate: false });

  return {
    cancelSubscription: execute,
    loading,
    message: error ? apiErrorMessage(error, 'No se pudo cancelar la renovación. Inténtalo de nuevo.') : '',
  };
};
