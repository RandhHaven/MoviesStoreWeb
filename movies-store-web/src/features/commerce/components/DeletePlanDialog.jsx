// src/features/commerce/components/DeletePlanDialog.jsx
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { useDeletePlan } from '../hooks/useDeletePlan';
import { PlanStatusDialog } from './PlanStatusDialog';

const IN_USE_MESSAGE = 'Tiene suscripciones o pagos, así que no se puede borrar.';

/** Borrar un plan. Si está en uso, ofrece desactivarlo (RN-13). */
export const DeletePlanDialog = ({ plan, onClose, onDeleted, onDeactivated }) => {
  const { deletePlan, loading, inUse, message } = useDeletePlan();

  const handleConfirm = async () => {
    try {
      await deletePlan(plan.id);
      onDeleted(plan.name);
    } catch {
      // El error lo expone useDeletePlan.
    }
  };

  if (inUse && plan.active) {
    return <PlanStatusDialog plan={plan} reason={IN_USE_MESSAGE} onClose={onClose} onSaved={onDeactivated} />;
  }

  return (
    <ConfirmDialog
      title={`Borrar el plan ${plan.name}`}
      text="No se puede deshacer."
      confirmLabel="Borrar"
      loadingLabel="Borrando..."
      danger
      loading={loading}
      error={inUse ? `${IN_USE_MESSAGE} Ya está inactivo y no se ofrece.` : message}
      onConfirm={handleConfirm}
      onClose={onClose}
    />
  );
};
