// src/features/ratings/components/RatingDialog.jsx
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { FormField } from '@/components/FormField';
import { Textarea } from '@/components/Input';
import { Modal, ModalActions } from '@/components/Modal';
import { useRatingForm } from '../hooks/useRatingForm';
import { REVIEW_MAX_LENGTH } from '../utils/ratingRules';
import { RatingInput } from './RatingInput';
import './RatingDialog.css';

/** Valorar un título (rating null) o cambiar la valoración propia. */
export const RatingDialog = ({ contentId, rating = null, onClose, onSaved, onDelete }) => {
  const form = useRatingForm({ contentId, rating, onSaved });
  const { values, loading, handleChange } = form;

  return (
    <Modal title={rating ? 'Tu valoración' : 'Valorar'} busy={loading} onClose={onClose}>
      <form className="rating-dialog" onSubmit={form.handleSubmit} noValidate>
        {form.message && <Alert>{form.message}</Alert>}

        <RatingInput value={values.score} error={form.scoreError} onChange={handleChange} />

        <FormField label="Reseña (opcional)" hint={`${values.review.length}/${REVIEW_MAX_LENGTH}`}>
          <Textarea
            name="review"
            rows={5}
            maxLength={REVIEW_MAX_LENGTH}
            value={values.review}
            onChange={handleChange}
          />
        </FormField>
        <p className="rating-dialog-note">Tu valoración es pública y muestra el nombre de tu perfil.</p>

        <ModalActions>
          {rating && (
            <Button className="rating-dialog-delete" onClick={onDelete} disabled={loading}>
              Borrar
            </Button>
          )}
          <Button onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar'}
          </Button>
        </ModalActions>
      </form>
    </Modal>
  );
};
