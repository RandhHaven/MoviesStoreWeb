// src/features/catalog/components/CreditPhoto.jsx
import { useState } from 'react';

/** Foto de una persona; sin foto, o si no carga, su inicial. */
export const CreditPhoto = ({ name, url = '' }) => {
  const [failed, setFailed] = useState(false);

  return (
    <span className="credits-photo" aria-hidden="true">
      {url && !failed ? (
        <img src={url} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      ) : (
        [...name][0]?.toUpperCase()
      )}
    </span>
  );
};
