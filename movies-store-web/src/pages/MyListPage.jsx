// src/pages/MyListPage.jsx
import { Link } from 'react-router-dom';
import { Alert } from '@/components/Alert';
import { EmptyState } from '@/components/EmptyState';
import { ContentGrid } from '@/features/catalog/components/ContentGrid';
import { toContentCard } from '@/features/catalog/utils/contentCard';
import { RemoveFromListButton } from '@/features/watchlist/components/RemoveFromListButton';
import { useMyList } from '@/features/watchlist/hooks/useMyList';
import './MyListPage.css';

const MyListPage = () => {
  const { contents, remove, busy, message, titleRef } = useMyList();

  return (
    <section className="my-list-page">
      <header className="my-list-page-header">
        <h1 className="my-list-page-title" ref={titleRef} tabIndex={-1}>
          Mi lista
        </h1>
        {contents.length > 0 && (
          <span className="my-list-page-count" role="status">
            {contents.length} {contents.length === 1 ? 'título' : 'títulos'}
          </span>
        )}
      </header>
      {message && <Alert>{message}</Alert>}

      {contents.length === 0 ? (
        <EmptyState title="Tu lista está vacía" text="Agrega títulos desde su detalle para encontrarlos aquí.">
          <Link to="/catalog" className="my-list-page-link">
            Explorar el catálogo
          </Link>
        </EmptyState>
      ) : (
        <ContentGrid
          cards={contents.map(toContentCard)}
          renderAction={({ id, title }) => (
            <RemoveFromListButton title={title} disabled={busy} onClick={() => remove(id)} />
          )}
        />
      )}
    </section>
  );
};

export default MyListPage;
