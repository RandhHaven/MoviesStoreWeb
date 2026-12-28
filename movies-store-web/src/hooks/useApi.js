// src/hooks/useApi.js
import { useCallback, useEffect, useRef, useState } from 'react';

// Hook base: ejecuta una petición y expone data, loading y error.
// immediate = true  -> carga al montar y cancela al desmontar (lecturas).
// immediate = false -> el componente llama a execute(...) desde un evento (escrituras).
export const useApi = (request, deps = [], { immediate = true } = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await request(...args);
      if (mounted.current) setData(result);
      return result;
    } catch (err) {
      if (err.name !== 'AbortError' && mounted.current) setError(err);
      throw err;
    } finally {
      if (mounted.current) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    if (!immediate) return undefined;
    const controller = new AbortController();
    execute(controller.signal).catch(() => {});
    return () => controller.abort();
  }, [execute, immediate]);

  return { data, loading, error, execute };
};
