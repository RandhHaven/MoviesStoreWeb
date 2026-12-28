// src/features/profiles/hooks/useSaveProfile.js
import { useApi } from '@/hooks/useApi';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import { apiFieldErrors } from '@/utils/apiFieldErrors';
import ProfilesService from '../services/ProfilesService';

const FORM_FIELDS = ['name', 'avatarUrl', 'maxAgeRating', 'language'];

const save = (id, values) =>
  id ? ProfilesService.updateProfile(id, values) : ProfilesService.createProfile(values);

// Lo que no corresponde a un campo del formulario, como el límite de perfiles, va en un aviso general.
const generalMessage = (error, fieldErrors) => {
  if (!error) return '';
  if (error.status === 404) return 'El perfil ya no existe.';
  const others = Object.keys(fieldErrors).filter((field) => !FORM_FIELDS.includes(field));
  if (others.length > 0) return others.map((field) => fieldErrors[field]).join(' ');
  if (Object.keys(fieldErrors).length > 0) return '';
  return apiErrorMessage(error, 'No se pudo guardar el perfil. Inténtalo de nuevo.');
};

// Crea (id null) o edita un perfil: saveProfile(id, values).
export const useSaveProfile = () => {
  const { loading, error, execute } = useApi(save, [], { immediate: false });
  const fieldErrors = apiFieldErrors(error);

  return { saveProfile: execute, loading, fieldErrors, message: generalMessage(error, fieldErrors) };
};
