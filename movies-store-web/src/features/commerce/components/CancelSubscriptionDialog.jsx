// src/features/commerce/components/CancelSubscriptionDialog.jsx
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { formatDate } from '@/utils/formatDate';
import { useCancelSubscription } from '../hooks/useCancelSubscription';

export const CancelSubscriptionDialog = ({ subscription, onClose, onCanceled }) => {
  const { cancelSubscription, loading, message } = useCancelSubscription();

  const handleConfirm = async () => {
    try {
      await cancelSubscription();
      onCanceled();
    } catch {
      // El error lo expone useCancelSubscription.
    }
  };

  return (
    <ConfirmDialog
      title="Cancelar la renovación"
      text={`Conservas el acceso hasta ${formatDate(subscription.currentPeriodEnd)}. No se devuelve lo pagado. Puedes renovar cuando quieras.`}
      confirmLabel="Cancelar renovación"
      cancelLabel="Volver"
      loadingLabel="Cancelando..."
      danger
      loading={loading}
      error={message}
      onConfirm={handleConfirm}
      onClose={onClose}
    />
  );
};
