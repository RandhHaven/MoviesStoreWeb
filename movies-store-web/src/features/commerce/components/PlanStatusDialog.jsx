// src/features/commerce/components/PlanStatusDialog.jsx
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { useSetPlanActive } from '../hooks/useSetPlanActive';

const TEXTS = {
  activate: 'Vuelve a ofrecerse y admite altas y renovaciones.',
  deactivate: 'Deja de ofrecerse y no se puede renovar. Las suscripciones vigentes lo conservan hasta que venzan.',
};

/**
 * Activar o desactivar un plan.
 * @param {{ plan: object, reason?: string, onClose: () => void, onSaved: (plan: object) => void }} props
 *   reason: por qué se ofrece, cuando se llega al intentar borrarlo
 */
export const PlanStatusDialog = ({ plan, reason = '', onClose, onSaved }) => {
  const { setPlanActive, loading, message } = useSetPlanActive();
  const action = plan.active ? 'Desactivar' : 'Activar';

  const handleConfirm = async () => {
    try {
      onSaved(await setPlanActive(plan.id, !plan.active));
    } catch {
      // El error lo expone useSetPlanActive.
    }
  };

  return (
    <ConfirmDialog
      title={`${action} el plan ${plan.name}`}
      text={[reason, plan.active ? TEXTS.deactivate : TEXTS.activate].filter(Boolean).join(' ')}
      confirmLabel={action}
      loading={loading}
      error={message}
      onConfirm={handleConfirm}
      onClose={onClose}
    />
  );
};
