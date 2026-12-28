// src/features/profiles/components/ProfileFormDialog.jsx
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { Checkbox } from '@/components/Checkbox';
import { FormField } from '@/components/FormField';
import { Input, Select } from '@/components/Input';
import { Modal, ModalActions } from '@/components/Modal';
import { useProfileForm } from '../hooks/useProfileForm';
import { AVATAR_URL_MAX_LENGTH, PROFILE_NAME_MAX_LENGTH } from '../utils/profileRules';
import './ProfileFormDialog.css';

/** Alta (profile null) y edición de un perfil. */
export const ProfileFormDialog = ({ profile = null, onClose, onSaved }) => {
  const form = useProfileForm({ profile, onSaved });
  const { values, errors, loading, handleChange } = form;

  return (
    <Modal title={profile ? 'Editar perfil' : 'Nuevo perfil'} busy={loading} onClose={onClose}>
      <form className="profile-form" onSubmit={form.handleSubmit} noValidate>
        {form.message && <Alert>{form.message}</Alert>}

        <FormField label="Nombre" error={errors.name}>
          <Input
            name="name"
            autoFocus
            autoComplete="off"
            maxLength={PROFILE_NAME_MAX_LENGTH}
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
          />
        </FormField>

        <FormField label="Imagen (URL, opcional)" error={errors.avatarUrl}>
          <Input
            type="url"
            name="avatarUrl"
            placeholder="https://"
            maxLength={AVATAR_URL_MAX_LENGTH}
            value={values.avatarUrl}
            onChange={handleChange}
            aria-invalid={Boolean(errors.avatarUrl)}
          />
        </FormField>

        <Checkbox label="Perfil infantil" name="isKids" checked={values.isKids} onChange={form.handleKidsChange} />

        <FormField label="Clasificación máxima" error={errors.maxAgeRating}>
          <Select name="maxAgeRating" options={form.ageRatings} value={values.maxAgeRating} onChange={handleChange} />
        </FormField>

        <FormField label="Idioma preferido" error={errors.language}>
          <Select
            name="language"
            placeholder="Sin preferencia"
            options={form.languageOptions}
            value={values.language}
            onChange={handleChange}
          />
        </FormField>

        <ModalActions>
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
