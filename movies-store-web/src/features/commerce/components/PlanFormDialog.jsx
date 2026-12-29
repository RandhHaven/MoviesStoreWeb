// src/features/commerce/components/PlanFormDialog.jsx
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { Checkbox } from '@/components/Checkbox';
import { FormField } from '@/components/FormField';
import { Input, Select, Textarea } from '@/components/Input';
import { Modal, ModalActions } from '@/components/Modal';
import { MEDIA_QUALITY_LABELS } from '@/constants/catalog';
import { BILLING_PERIOD_LABELS } from '@/constants/commerce';
import { usePlanForm } from '../hooks/usePlanForm';
import {
  MAX_PROFILES_LABELS,
  PLAN_CODE_MAX_LENGTH,
  PLAN_DESCRIPTION_MAX_LENGTH,
  PLAN_NAME_MAX_LENGTH,
} from '../utils/planForm';
import './PlanFormDialog.css';

/** Alta (plan null) y edición de un plan. */
export const PlanFormDialog = ({ plan = null, onClose, onSaved }) => {
  const { values, errors, message, loading, handleChange, handleSubmit } = usePlanForm({ plan, onSaved });
  // Props comunes de los campos, que se enlazan por su nombre.
  const field = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[name]),
  });

  return (
    <Modal title={plan ? 'Editar plan' : 'Nuevo plan'} busy={loading} onClose={onClose}>
      <form className="plan-form" onSubmit={handleSubmit} noValidate>
        {message && <Alert>{message}</Alert>}

        <div className="plan-form-row">
          <FormField label="Código" error={errors.code}>
            <Input {...field('code')} autoFocus autoComplete="off" maxLength={PLAN_CODE_MAX_LENGTH} />
          </FormField>
          <FormField label="Nombre" error={errors.name}>
            <Input {...field('name')} autoComplete="off" maxLength={PLAN_NAME_MAX_LENGTH} />
          </FormField>
        </div>

        <FormField label="Descripción (opcional)" error={errors.description}>
          <Textarea {...field('description')} rows={2} maxLength={PLAN_DESCRIPTION_MAX_LENGTH} />
        </FormField>

        <div className="plan-form-row">
          <FormField label="Precio" error={errors.price}>
            <Input {...field('price')} type="number" min="0" step="0.01" />
          </FormField>
          <FormField label="Moneda" error={errors.currency}>
            <Input {...field('currency')} autoComplete="off" maxLength={3} />
          </FormField>
        </div>
        {plan && (
          <p className="plan-form-note">Un precio nuevo se aplica a las próximas altas y renovaciones, no a los pagos hechos.</p>
        )}

        <div className="plan-form-row">
          <FormField label="Período" error={errors.billingPeriodMonths}>
            <Select {...field('billingPeriodMonths')} options={BILLING_PERIOD_LABELS} />
          </FormField>
          <FormField label="Calidad máxima" error={errors.maxQuality}>
            <Select {...field('maxQuality')} options={MEDIA_QUALITY_LABELS} />
          </FormField>
          <FormField label="Perfiles" error={errors.maxProfiles}>
            <Select {...field('maxProfiles')} options={MAX_PROFILES_LABELS} />
          </FormField>
        </div>

        <Checkbox label="Activo: admite altas y renovaciones" name="active" checked={values.active} onChange={handleChange} />

        <ModalActions>
          <Button onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar'}
          </Button>
        </ModalActions>
      </form>
    </Modal>
  );
};
