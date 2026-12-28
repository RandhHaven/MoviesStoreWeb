// src/hooks/useLoaderResource.js
import { useLoaderData, useRevalidator } from 'react-router-dom';

/**
 * Datos que el loader de la ruta cargó antes de renderizar. Los hooks de cada dominio se construyen
 * sobre este y les dan nombre; reload vuelve a ejecutar los loaders de la pantalla.
 */
export const useLoaderResource = () => {
  const data = useLoaderData();
  const { revalidate, state } = useRevalidator();

  return { data, reloading: state === 'loading', reload: revalidate };
};
