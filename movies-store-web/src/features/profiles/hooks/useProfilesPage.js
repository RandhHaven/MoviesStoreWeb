// src/features/profiles/hooks/useProfilesPage.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from './useProfile';
import { useProfiles } from './useProfiles';

// Diálogo abierto: { type, profile }. En el alta, profile es null.
const FORM = 'form';
const DELETE = 'delete';

/**
 * Estado de la pantalla de perfiles: elegir uno, modo administrar y diálogos de guardar y borrar.
 * Tras guardar o borrar se recarga el listado; profilesLoader ajusta el perfil activo.
 */
export const useProfilesPage = () => {
  const { profiles, canAdd, reload } = useProfiles();
  const { selectProfile } = useProfile();
  const [managing, setManaging] = useState(false);
  const [dialog, setDialog] = useState(null);
  const navigate = useNavigate();

  const closeDialog = () => setDialog(null);

  const finish = () => {
    closeDialog();
    reload();
  };

  const handleDeleted = () => {
    // Sin perfiles no hay nada que administrar.
    if (profiles.length === 1) setManaging(false);
    finish();
  };

  const handleSelect = (profile) => {
    selectProfile(profile);
    navigate('/');
  };

  return {
    profiles,
    canAdd,
    managing,
    toggleManaging: () => setManaging((current) => !current),
    formDialog: dialog?.type === FORM ? dialog : null,
    deleteDialog: dialog?.type === DELETE ? dialog : null,
    openCreate: () => setDialog({ type: FORM, profile: null }),
    openEdit: (profile) => setDialog({ type: FORM, profile }),
    openDelete: (profile) => setDialog({ type: DELETE, profile }),
    closeDialog,
    handleSaved: finish,
    handleDeleted,
    handleSelect,
  };
};
