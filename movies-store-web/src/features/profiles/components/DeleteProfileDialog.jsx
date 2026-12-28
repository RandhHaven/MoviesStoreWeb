// src/features/profiles/components/DeleteProfileDialog.jsx
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { useDeleteProfile } from '../hooks/useDeleteProfile';

export const DeleteProfileDialog = ({ profile, onClose, onDeleted }) => {
  const { deleteProfile, loading, message } = useDeleteProfile();

  const handleConfirm = async () => {
    try {
      await deleteProfile(profile.id);
      onDeleted();
    } catch {
      // El error lo expone useDeleteProfile.
    }
  };

  return (
    <ConfirmDialog
      title={`Borrar el perfil ${profile.name}`}
      text="También se borran su lista, su progreso y sus valoraciones. No se puede deshacer."
      confirmLabel="Borrar"
      loadingLabel="Borrando..."
      danger
      loading={loading}
      error={message}
      onConfirm={handleConfirm}
      onClose={onClose}
    />
  );
};
