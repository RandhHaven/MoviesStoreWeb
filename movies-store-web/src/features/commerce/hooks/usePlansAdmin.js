// src/features/commerce/hooks/usePlansAdmin.js
import { useState } from 'react';
import { useLoaderResource } from '@/hooks/useLoaderResource';

// Diálogo abierto: { type, plan }. En el alta, plan es null.
const FORM = 'form';
const STATUS = 'status';
const DELETE = 'delete';

const NONE = [];

/** Estado de la pantalla de planes: listado cargado por plansAdminLoader, diálogos y aviso. */
export const usePlansAdmin = () => {
  const { data, reload } = useLoaderResource();
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState('');

  const open = (type, plan) => {
    setNotice('');
    setDialog({ type, plan });
  };

  const finish = (text) => {
    setDialog(null);
    setNotice(text);
    reload();
  };

  return {
    plans: data?.plans ?? NONE,
    formDialog: dialog?.type === FORM ? dialog : null,
    statusDialog: dialog?.type === STATUS ? dialog : null,
    deleteDialog: dialog?.type === DELETE ? dialog : null,
    openCreate: () => open(FORM, null),
    openEdit: (plan) => open(FORM, plan),
    openStatus: (plan) => open(STATUS, plan),
    openDelete: (plan) => open(DELETE, plan),
    closeDialog: () => setDialog(null),
    handleSaved: (name) => finish(`Plan ${name} guardado.`),
    handleStatusSaved: ({ name, active }) => finish(`Plan ${name} ${active ? 'activado' : 'desactivado'}.`),
    handleDeleted: (name) => finish(`Plan ${name} borrado.`),
    notice,
    dismissNotice: () => setNotice(''),
  };
};
