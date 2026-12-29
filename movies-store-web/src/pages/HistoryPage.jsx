// src/pages/HistoryPage.jsx
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { Pagination } from '@/components/Pagination';
import { HistoryList } from '@/features/playback/components/HistoryList';
import { useHistory } from '@/features/playback/hooks/useHistory';
import './HistoryPage.css';

const ITEM_LABEL = ['reproducción', 'reproducciones'];

const HistoryPage = () => {
  const { items, page, setPageNumber } = useHistory();

  if (page.totalCount === 0) {
    return (
      <section className="history-page">
        <h1 className="history-page-title">Historial</h1>
        <EmptyState title="Todavía no viste nada" text="Las películas y los episodios que reproduzcas aparecerán aquí.">
          <Link to="/catalog" className="history-page-link">
            Explorar el catálogo
          </Link>
        </EmptyState>
      </section>
    );
  }

  return (
    <section className="history-page">
      <h1 className="history-page-title">Historial</h1>
      {items.length > 0 ? (
        <>
          <HistoryList items={items} />
          <Pagination {...page} itemLabel={ITEM_LABEL} onPageChange={setPageNumber} />
        </>
      ) : (
        <EmptyState title="Esta página del historial no existe">
          <Button onClick={() => setPageNumber(1)}>Ir a la primera página</Button>
        </EmptyState>
      )}
    </section>
  );
};

export default HistoryPage;
