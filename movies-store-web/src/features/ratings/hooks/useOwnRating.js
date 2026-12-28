// src/features/ratings/hooks/useOwnRating.js
import { useState } from 'react';

const FORM = 'form';
const DELETE = 'delete';

/** Diálogos para valorar y borrar la valoración propia, y aviso del resultado. onChanged recarga la pantalla. */
export const useOwnRating = (onChanged) => {
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState('');

  const finish = (text) => {
    setDialog(null);
    setNotice(text);
    onChanged();
  };

  return {
    formOpen: dialog === FORM,
    deleteOpen: dialog === DELETE,
    openForm: () => {
      setNotice('');
      setDialog(FORM);
    },
    openDelete: () => setDialog(DELETE),
    closeDialog: () => setDialog(null),
    handleSaved: () => finish('Guardamos tu valoración.'),
    handleDeleted: () => finish('Borramos tu valoración.'),
    notice,
    dismissNotice: () => setNotice(''),
  };
};
