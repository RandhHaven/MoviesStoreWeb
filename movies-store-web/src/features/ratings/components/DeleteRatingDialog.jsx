// src/features/ratings/components/DeleteRatingDialog.jsx
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { useDeleteRating } from '../hooks/useDeleteRating';

export const DeleteRatingDialog = ({ contentId, onClose, onDeleted }) => {
  const { deleteRating, loading, message } = useDeleteRating(contentId);

  const handleConfirm = async () => {
    try {
      await deleteRating();
      onDeleted();
    } catch {
      // El error lo expone useDeleteRating.
    }
  };

  return (
    <ConfirmDialog
      title="Borrar tu valoración"
      text="Se borran tu puntaje y tu reseña. No se puede deshacer."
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
