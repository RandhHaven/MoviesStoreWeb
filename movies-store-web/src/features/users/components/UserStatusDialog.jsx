// src/features/users/components/UserStatusDialog.jsx
import { useEffect, useRef } from 'react';
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { FormField } from '@/components/FormField';
import { Select, Textarea } from '@/components/Input';
import { Modal, ModalActions } from '@/components/Modal';
import { ACCOUNT_NOTE_MAX_LENGTH, ACCOUNT_STATUS_REASON_LABELS } from '@/constants/accounts';
import { useUserStatusForm } from '../hooks/useUserStatusForm';
import { STATUS_CHANGE } from '../utils/accountStatusActions';
import './UserStatusDialog.css';

export const UserStatusDialog = ({ account, targetStatus, onClose, onSaved }) => {
  const { title, description, confirm, danger } = STATUS_CHANGE[targetStatus];
  const { values, handleChange, handleSubmit, requiresReason, reasonError, loading, errors } = useUserStatusForm({
    account,
    targetStatus,
    onSaved,
  });
  const firstFieldRef = useRef(null);

  useEffect(() => firstFieldRef.current?.focus(), []);

  return (
    <Modal title={title} busy={loading} onClose={onClose}>
      <p className="user-status-dialog-account">{account.email}</p>
      <p className="user-status-dialog-description">{description}</p>

      <form className="user-status-dialog-form" onSubmit={handleSubmit} noValidate>
        {errors.length > 0 && <Alert>{errors.join(' ')}</Alert>}

        {requiresReason && (
          <FormField label="Motivo" error={reasonError}>
            <Select
              ref={firstFieldRef}
              name="reason"
              placeholder="Selecciona un motivo"
              options={ACCOUNT_STATUS_REASON_LABELS}
              value={values.reason}
              onChange={handleChange}
              aria-invalid={Boolean(reasonError)}
            />
          </FormField>
        )}

        <FormField label="Nota (opcional)" hint={`${values.note.length}/${ACCOUNT_NOTE_MAX_LENGTH}`}>
          <Textarea
            ref={requiresReason ? undefined : firstFieldRef}
            name="note"
            maxLength={ACCOUNT_NOTE_MAX_LENGTH}
            placeholder={requiresReason ? 'Ej.: factura de noviembre sin pagar' : 'Ej.: pago registrado el 12/12'}
            value={values.note}
            onChange={handleChange}
          />
        </FormField>

        <ModalActions>
          <Button onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button type="submit" variant={danger ? 'danger' : 'primary'} disabled={loading}>
            {loading ? 'Guardando...' : confirm}
          </Button>
        </ModalActions>
      </form>
    </Modal>
  );
};
