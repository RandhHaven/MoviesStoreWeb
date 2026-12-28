// src/components/Pagination.jsx
import { Button } from './Button';
import './Pagination.css';

/**
 * Total de resultados y botones de página (solo si hay más de una).
 * @param {{ itemLabel?: [string, string] }} props itemLabel: nombre en singular y plural
 */
export const Pagination = ({
  pageNumber = 1,
  totalPages = 0,
  totalCount = 0,
  itemLabel = ['resultado', 'resultados'],
  loading = false,
  onPageChange = () => {},
}) => {
  const [singular, plural] = itemLabel;
  const hasPages = totalPages > 1;

  return (
    <footer className="ui-pagination">
      <span className="ui-pagination-summary">
        {totalCount} {totalCount === 1 ? singular : plural}
        {hasPages && ` · página ${pageNumber} de ${totalPages}`}
      </span>
      {hasPages && (
        <div className="ui-pagination-buttons">
          <Button size="small" onClick={() => onPageChange(pageNumber - 1)} disabled={pageNumber <= 1 || loading}>
            Anterior
          </Button>
          <Button
            size="small"
            onClick={() => onPageChange(pageNumber + 1)}
            disabled={pageNumber >= totalPages || loading}
          >
            Siguiente
          </Button>
        </div>
      )}
    </footer>
  );
};
