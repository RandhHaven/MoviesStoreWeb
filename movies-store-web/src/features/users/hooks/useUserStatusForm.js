// src/features/users/hooks/useUserStatusForm.js
import { useState } from 'react';
import { ACCOUNT_STATUS } from '@/constants/accounts';
import { useForm } from '@/hooks/useForm';
import { useUpdateUserStatus } from './useUpdateUserStatus';

const INITIAL_VALUES = { reason: '', note: '' };

/**
 * Formulario de cambio de estado de una cuenta. El motivo es obligatorio salvo al reactivar.
 * @param {{ account: { id: string }, targetStatus: number, onSaved: (account: object) => void }} options
 */
export const useUserStatusForm = ({ account, targetStatus, onSaved }) => {
  const { values, handleChange } = useForm(INITIAL_VALUES);
  const { updateStatus, loading, errors } = useUpdateUserStatus();
  const [submitted, setSubmitted] = useState(false);

  const requiresReason = targetStatus !== ACCOUNT_STATUS.ACTIVE;
  const reasonMissing = requiresReason && !values.reason;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (reasonMissing) return;

    try {
      const updated = await updateStatus(account.id, {
        status: targetStatus,
        reason: requiresReason ? Number(values.reason) : null,
        note: values.note.trim() || null,
      });
      onSaved(updated);
    } catch {
      // Los errores los expone useUpdateUserStatus.
    }
  };

  return {
    values,
    handleChange,
    handleSubmit,
    requiresReason,
    reasonError: submitted && reasonMissing ? 'Selecciona un motivo.' : '',
    loading,
    errors,
  };
};
