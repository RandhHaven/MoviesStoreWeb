// src/features/catalog/components/ContentGrid.jsx
import { ContentCard } from './ContentCard';
import './ContentGrid.css';

/**
 * Cuadrícula de títulos.
 * @param {{ cards: object[], renderAction?: (card: object) => import('react').ReactNode }} props cards: props de
 *   ContentCard más id; renderAction: control propio de la pantalla, sobre la esquina del póster
 */
export const ContentGrid = ({ cards, renderAction }) => (
  <ul className="content-grid">
    {cards.map(({ id, ...card }) => (
      <li key={id}>
        <ContentCard {...card} />
        {renderAction && <div className="content-grid-action">{renderAction({ id, ...card })}</div>}
      </li>
    ))}
  </ul>
);
