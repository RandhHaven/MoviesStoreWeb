// src/pages/CatalogPage.jsx
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { Pagination } from '@/components/Pagination';
import { CatalogFilters } from '@/features/catalog/components/CatalogFilters';
import { ContentGrid } from '@/features/catalog/components/ContentGrid';
import { useCatalog } from '@/features/catalog/hooks/useCatalog';
import { toContentCard } from '@/features/catalog/utils/contentCard';
import './CatalogPage.css';

const ITEM_LABEL = ['título', 'títulos'];

const emptyTitle = ({ hiddenCount, hasFilters }) => {
  if (hiddenCount > 0) return 'Aquí no hay títulos para tu perfil';
  return hasFilters ? 'No encontramos títulos con esos filtros' : 'Todavía no hay títulos en el catálogo';
};

const CatalogPage = () => {
  const catalog = useCatalog();
  const { contents, hiddenCount, page, hasFilters } = catalog;

  return (
    <section className="catalog-page">
      <h1 className="catalog-page-title">Catálogo</h1>
      <CatalogFilters {...catalog.filterProps} />

      {contents.length === 0 ? (
        <EmptyState title={emptyTitle(catalog)}>
          {hasFilters && <Button onClick={catalog.clearFilters}>Limpiar filtros</Button>}
        </EmptyState>
      ) : (
        <ContentGrid cards={contents.map(toContentCard)} />
      )}

      {hiddenCount > 0 && (
        <p className="catalog-page-note">
          En esta página se ocultaron títulos que superan la clasificación de tu perfil. El total los incluye.
        </p>
      )}
      {page.totalCount > 0 && (
        <Pagination {...page} itemLabel={ITEM_LABEL} onPageChange={catalog.setPageNumber} />
      )}
    </section>
  );
};

export default CatalogPage;
