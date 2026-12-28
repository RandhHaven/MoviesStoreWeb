// src/components/ConfirmDialog.jsx
import { Alert } from './Alert';
import { Button } from './Button';
import { Modal, ModalActions } from './Modal';
import './ConfirmDialog.css';

/**
 * Pide confirmación antes de una acción. Mientras loading es true no se puede cerrar ni repetir.
 * @param {{ error?: string, danger?: boolean, onConfirm?: () => void, onClose?: () => void }} props
 */
export const ConfirmDialog = ({
  title = '',
  text = '',
  confirmLabel = 'Confirmar',
  loadingLabel = 'Guardando...',
  danger = false,
  loading = false,
  error = '',
  onConfirm,
  onClose,
}) => (
  <Modal title={title} busy={loading} onClose={onClose}>
    <p className="ui-confirm-text">{text}</p>
    {error && <Alert>{error}</Alert>}
    <ModalActions>
      <Button onClick={onClose} disabled={loading} autoFocus>
        Cancelar
      </Button>
      <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} disabled={loading}>
        {loading ? loadingLabel : confirmLabel}
      </Button>
    </ModalActions>
  </Modal>
);
