// src/pages/PaymentsAdminPage.jsx
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { PageSection } from '@/components/PageSection';
import { Pagination } from '@/components/Pagination';
import { PaymentsFilters } from '@/features/commerce/components/PaymentsFilters';
import { PaymentsTable } from '@/features/commerce/components/PaymentsTable';
import { usePaymentsAdmin } from '@/features/commerce/hooks/usePaymentsAdmin';

const ITEM_LABEL = ['pago', 'pagos'];

const PaymentsAdminPage = () => {
  const { payments, page, setPageNumber, invalidRange, filterProps } = usePaymentsAdmin();

  return (
    <PageSection
      title="Pagos"
      subtitle="Un pago aprobado sin suscripción aparece resaltado: puede requerir una revisión manual."
    >
      <PaymentsFilters {...filterProps} />

      {invalidRange && <Alert>La fecha Desde no puede ser posterior a Hasta.</Alert>}
      {payments.length > 0 && (
        <>
          <PaymentsTable payments={payments} showAccount />
          <Pagination {...page} itemLabel={ITEM_LABEL} onPageChange={setPageNumber} />
        </>
      )}
      {payments.length === 0 && page.totalCount > 0 && (
        <EmptyState title="Esta página de pagos no existe">
          <Button onClick={() => setPageNumber(1)}>Ir a la primera página</Button>
        </EmptyState>
      )}
      {!invalidRange && page.totalCount === 0 && <EmptyState title="No hay pagos que coincidan con los filtros" />}
    </PageSection>
  );
};

export default PaymentsAdminPage;
