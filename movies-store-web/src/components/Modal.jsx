// src/components/Modal.jsx
import { useId } from 'react';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import './Modal.css';

/**
 * Diálogo modal. Se cierra con Escape o al pulsar fuera, salvo que esté ocupado.
 * @param {{ title?: string, busy?: boolean, onClose?: () => void }} props
 */
export const Modal = ({ title = '', busy = false, onClose = () => {}, children }) => {
  const titleId = useId();
  useEscapeKey(busy ? null : onClose);

  const handleBackdropMouseDown = (event) => {
    if (event.target === event.currentTarget && !busy) onClose();
  };

  return (
    <div className="ui-modal-backdrop" onMouseDown={handleBackdropMouseDown}>
      <div className="ui-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <h2 id={titleId} className="ui-modal-title">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
};

export const ModalActions = ({ children }) => <div className="ui-modal-actions">{children}</div>;
