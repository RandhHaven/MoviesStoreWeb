// src/features/catalog/components/Poster.jsx
import { useState } from 'react';
import { FilmIcon } from '@/components/Icons';
import { classNames } from '@/utils/classNames';
import './Poster.css';

/**
 * Imagen de un título; sin imagen, o si no carga, un ícono. Es decorativa: el título va siempre al lado.
 * @param {{ url?: string, shape?: 'portrait' | 'landscape' }} props
 */
export const Poster = ({ url = '', shape = 'portrait' }) => {
  const [failedUrl, setFailedUrl] = useState(null);

  return (
    <span className={classNames('poster', `poster-${shape}`)} aria-hidden="true">
      {url && url !== failedUrl ? (
        <img src={url} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailedUrl(url)} />
      ) : (
        <FilmIcon className="poster-icon" />
      )}
    </span>
  );
};
