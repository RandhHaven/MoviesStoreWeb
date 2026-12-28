// src/features/profiles/hooks/useProfileForm.js
import { useState } from 'react';
import { KIDS_MAX_AGE_RATING } from '@/constants/catalog';
import { useForm } from '@/hooks/useForm';
import { LANGUAGE_LABELS, ageRatingOptions, toProfileRequest, toProfileValues, validateProfile } from '../utils/profileRules';
import { useSaveProfile } from './useSaveProfile';

/**
 * Formulario de alta (profile null) y edición de un perfil.
 * @param {{ profile: object | null, onSaved: () => void }} options
 */
export const useProfileForm = ({ profile, onSaved }) => {
  const { values, handleChange, setValues } = useForm(toProfileValues(profile));
  const { saveProfile, loading, fieldErrors, message } = useSaveProfile();
  const [submitted, setSubmitted] = useState(false);
  const errors = validateProfile(values);

  // Al marcar infantil, una clasificación superior baja a la máxima permitida.
  const handleKidsChange = ({ target }) =>
    setValues((current) => ({
      ...current,
      isKids: target.checked,
      maxAgeRating: target.checked
        ? String(Math.min(Number(current.maxAgeRating), KIDS_MAX_AGE_RATING))
        : current.maxAgeRating,
    }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;

    try {
      await saveProfile(profile?.id ?? null, toProfileRequest(values));
      onSaved();
    } catch {
      // Los errores los expone useSaveProfile.
    }
  };

  // Un idioma guardado que no está en la lista se conserva como opción, para no perderlo al editar.
  const { language } = values;
  const languageOptions =
    !language || LANGUAGE_LABELS[language] ? LANGUAGE_LABELS : { ...LANGUAGE_LABELS, [language]: language };

  return {
    values,
    errors: submitted ? { ...fieldErrors, ...errors } : {},
    message,
    loading,
    ageRatings: ageRatingOptions(values.isKids),
    languageOptions,
    handleChange,
    handleKidsChange,
    handleSubmit,
  };
};
