// src/features/catalog/components/ContentRow.jsx
import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import { ContentCard } from './ContentCard';
import './ContentRow.css';

/**
 * Fila horizontal de títulos. Sin títulos no se muestra.
 * @param {{ title: string, cards: object[], allTo?: string }} props cards: props de ContentCard más id;
 *   allTo: destino de "Ver todo"
 */
export const ContentRow = ({ title, cards, allTo = '' }) =>
  cards.length > 0 ? <FilledRow title={title} cards={cards} allTo={allTo} /> : null;

const FilledRow = ({ title, cards, allTo }) => {
  const titleId = useId();
  const { ref, canGoBack, canGoForward, onScroll, goBack, goForward } = useHorizontalScroll();

  return (
    <section className="content-row" aria-labelledby={titleId}>
      <header className="content-row-header">
        <h2 id={titleId} className="content-row-title">
          {title}
        </h2>
        {allTo && (
          <Link to={allTo} className="content-row-link" aria-label={`Ver todo: ${title}`}>
            Ver todo
          </Link>
        )}
        {(canGoBack || canGoForward) && (
          <div className="content-row-arrows">
            <button type="button" aria-label={`${title}: anteriores`} disabled={!canGoBack} onClick={goBack}>
              ‹
            </button>
            <button type="button" aria-label={`${title}: siguientes`} disabled={!canGoForward} onClick={goForward}>
              ›
            </button>
          </div>
        )}
      </header>
      <ul className="content-row-list" ref={ref} onScroll={onScroll}>
        {cards.map(({ id, ...card }) => (
          <li key={id}>
            <ContentCard {...card} />
          </li>
        ))}
      </ul>
    </section>
  );
};
