// src/hooks/useForm.js
import { useCallback, useState } from 'react';

// Estado de formulario controlado: los inputs se enlazan por su atributo name.
export const useForm = (initialValues = {}) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = useCallback(({ target }) => {
    const { name, type, value, checked } = target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }, []);

  const reset = useCallback(() => setValues(initialValues), [initialValues]);

  return { values, handleChange, setValues, reset };
};
