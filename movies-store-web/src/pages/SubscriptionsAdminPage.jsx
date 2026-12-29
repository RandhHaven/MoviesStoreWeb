// src/pages/SubscriptionsAdminPage.jsx
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { PageSection } from '@/components/PageSection';
import { Pagination } from '@/components/Pagination';
import { SubscriptionsFilters } from '@/features/commerce/components/SubscriptionsFilters';
import { SubscriptionsTable } from '@/features/commerce/components/SubscriptionsTable';
import { useSubscriptionsAdmin } from '@/features/commerce/hooks/useSubscriptionsAdmin';

const ITEM_LABEL = ['suscripción', 'suscripciones'];

const SubscriptionsAdminPage = () => {
  const { subscriptions, page, setPageNumber, filterProps } = useSubscriptionsAdmin();

  return (
    <PageSection title="Suscripciones" subtitle="Consulta quién está suscripto, a qué plan y hasta cuándo.">
      <SubscriptionsFilters {...filterProps} />

      {subscriptions.length > 0 && (
        <>
          <SubscriptionsTable subscriptions={subscriptions} />
          <Pagination {...page} itemLabel={ITEM_LABEL} onPageChange={setPageNumber} />
        </>
      )}
      {subscriptions.length === 0 && page.totalCount > 0 && (
        <EmptyState title="Esta página de suscripciones no existe">
          <Button onClick={() => setPageNumber(1)}>Ir a la primera página</Button>
        </EmptyState>
      )}
      {page.totalCount === 0 && <EmptyState title="No hay suscripciones que coincidan con los filtros" />}
    </PageSection>
  );
};

export default SubscriptionsAdminPage;
