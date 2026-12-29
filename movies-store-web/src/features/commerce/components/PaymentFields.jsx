// src/features/commerce/components/PaymentFields.jsx
import { FormField } from '@/components/FormField';
import { Select } from '@/components/Input';
import { DUES_LABELS } from '@/constants/commerce';

/** Medio de pago, banco (solo si hay alguno) y cuotas. */
export const PaymentFields = ({ values, errors = {}, methodOptions = {}, bankOptions = {}, disabled = false, onChange }) => {
  const fieldProps = (name) => ({
    name,
    value: values[name],
    disabled,
    'aria-invalid': Boolean(errors[name]),
    onChange,
  });
  const hasMethods = Object.keys(methodOptions).length > 0;

  return (
    <>
      <FormField label="Medio de pago" error={errors.paymentMethod}>
        <Select
          placeholder={hasMethods ? 'Elige un medio de pago' : 'No hay medios de pago disponibles'}
          options={methodOptions}
          required
          {...fieldProps('paymentMethod')}
        />
      </FormField>
      {Object.keys(bankOptions).length > 0 && (
        <FormField label="Banco (opcional)" error={errors.bank}>
          <Select placeholder="Sin banco" options={bankOptions} {...fieldProps('bank')} />
        </FormField>
      )}
      <FormField label="Cuotas" error={errors.dues}>
        <Select options={DUES_LABELS} {...fieldProps('dues')} />
      </FormField>
    </>
  );
};
