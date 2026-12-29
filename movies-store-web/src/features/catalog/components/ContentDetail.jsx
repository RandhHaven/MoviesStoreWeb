// src/features/catalog/components/ContentDetail.jsx
import { Alert } from '@/components/Alert';
import { ButtonLink } from '@/components/ButtonLink';
import { Poster } from '@/components/Poster';
import { trailerUrlOf } from '../utils/contentRules';
import { CreditsList } from './CreditsList';
import './ContentDetail.css';

/**
 * Detalle común de película y serie: cabecera, sinopsis y reparto. La página completa lo demás.
 * @param {{ content: object, facts: Array<string | number>, restricted?: boolean,
 *   rating?: import('react').ReactNode, actions?: import('react').ReactNode,
 *   episodes?: import('react').ReactNode, children?: import('react').ReactNode }} props
 *   restricted: la clasificación supera la del perfil; oculta las acciones. children: reseñas
 */
export const ContentDetail = ({ content, facts, restricted = false, rating, actions, episodes, children }) => {
  const { title, originalTitle, synopsis, posterUrl, backdropUrl, published, credits } = content;
  const trailerUrl = trailerUrlOf(content);

  return (
    <article className="content-detail">
      <header className="content-detail-hero">
        {backdropUrl && (
          <img className="content-detail-backdrop" src={backdropUrl} alt="" referrerPolicy="no-referrer" />
        )}
        <div className="content-detail-poster">
          <Poster url={posterUrl} />
        </div>
        <div className="content-detail-info">
          <h1 className="content-detail-title">{title}</h1>
          {originalTitle && originalTitle !== title && <p className="content-detail-original">{originalTitle}</p>}
          <p className="content-detail-facts">{facts.join(' · ')}</p>
          {rating}
          {!published && <p className="content-detail-unpublished">Sin publicar: solo lo ve un administrador.</p>}
          {restricted ? (
            <Alert>Este título no está disponible para tu perfil: supera su clasificación máxima.</Alert>
          ) : (
            <div className="content-detail-actions">
              {actions}
              {trailerUrl && <ButtonLink href={trailerUrl}>Tráiler</ButtonLink>}
            </div>
          )}
        </div>
      </header>

      {synopsis && <p className="content-detail-synopsis">{synopsis}</p>}
      {episodes}
      <CreditsList credits={credits} />
      {children}
    </article>
  );
};
