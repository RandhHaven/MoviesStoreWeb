import React, { useEffect, useRef, useState } from 'react';
import {
  ACCOUNT_NOTE_MAX_LENGTH,
  ACCOUNT_STATUS,
  ACCOUNT_STATUS_REASON_LABELS,
} from '../../constants/accounts';
import { useForm } from '../../hooks/useForm';
import { useUpdateUserStatus } from '../../hooks/useUpdateUserStatus';

const ACTIONS = {
  [ACCOUNT_STATUS.BLOCKED]: {
    title: 'Bloquear cuenta',
    description: 'El usuario no podrá iniciar sesión y su sesión actual se cerrará. Podrás reactivarla cuando se resuelva el motivo (por ejemplo, al registrar el pago).',
    confirm: 'Bloquear',
    danger: true,
  },
  [ACCOUNT_STATUS.DISABLED]: {
    title: 'Inhabilitar cuenta',
    description: 'Baja administrativa: el usuario no podrá iniciar sesión y su sesión actual se cerrará.',
    confirm: 'Inhabilitar',
    danger: true,
  },
  [ACCOUNT_STATUS.ACTIVE]: {
    title: 'Reactivar cuenta',
    description: 'El usuario podrá volver a iniciar sesión y usar el catálogo.',
    confirm: 'Reactivar',
    danger: false,
  },
};

const INITIAL_VALUES = { reason: '', note: '' };

export const UserStatusDialog = ({ account, targetStatus, onClose, onSaved }) => {
  const action = ACTIONS[targetStatus];
  const requiresReason = targetStatus !== ACCOUNT_STATUS.ACTIVE;
  const { values, handleChange } = useForm(INITIAL_VALUES);
  const { updateStatus, loading, errors } = useUpdateUserStatus();
  const [submitted, setSubmitted] = useState(false);
  const firstFieldRef = useRef(null);

  const reasonMissing = requiresReason && !values.reason;

  // Escape cierra el diálogo salvo mientras se guarda.
  const closeRef = useRef(onClose);
  closeRef.current = loading ? null : onClose;

  useEffect(() => {
    firstFieldRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeRef.current?.();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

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

  return (
    <div className="users-admin-dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && !loading && onClose()}>
      <div className="users-admin-dialog" role="dialog" aria-modal="true" aria-labelledby="user-status-dialog-title">
        <h2 id="user-status-dialog-title" className="users-admin-dialog-title">
          {action.title}
        </h2>
        <p className="users-admin-dialog-account">{account.email}</p>
        <p className="users-admin-dialog-description">{action.description}</p>

        <form className="users-admin-dialog-form" onSubmit={handleSubmit} noValidate>
          {errors.length > 0 && (
            <div className="users-admin-alert" role="alert">
              {errors.join(' ')}
            </div>
          )}

          {requiresReason && (
            <label className="users-admin-field">
              <span className="users-admin-label">Motivo</span>
              <select
                ref={firstFieldRef}
                className="users-admin-input"
                name="reason"
                value={values.reason}
                onChange={handleChange}
                aria-invalid={submitted && reasonMissing}
              >
                <option value="">Selecciona un motivo</option>
                {Object.entries(ACCOUNT_STATUS_REASON_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              {submitted && reasonMissing && <span className="users-admin-field-error">Selecciona un motivo.</span>}
            </label>
          )}

          <label className="users-admin-field">
            <span className="users-admin-label">Nota (opcional)</span>
            <textarea
              ref={requiresReason ? undefined : firstFieldRef}
              className="users-admin-input users-admin-textarea"
              name="note"
              rows={3}
              maxLength={ACCOUNT_NOTE_MAX_LENGTH}
              placeholder={requiresReason ? 'Ej.: factura de noviembre sin pagar' : 'Ej.: pago registrado el 12/12'}
              value={values.note}
              onChange={handleChange}
            />
            <span className="users-admin-field-hint">
              {values.note.length}/{ACCOUNT_NOTE_MAX_LENGTH}
            </span>
          </label>

          <div className="users-admin-dialog-actions">
            <button type="button" className="users-admin-button" onClick={onClose} disabled={loading}>
              Cancelar
            </button>
            <button
              type="submit"
              className={`users-admin-button ${action.danger ? 'users-admin-button-danger' : 'users-admin-button-primary'}`}
              disabled={loading}
            >
              {loading ? 'Guardando...' : action.confirm}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
