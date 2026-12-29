// src/pages/MyPaymentsPage.jsx
import { Button } from '@/components/Button';
import { ButtonLink } from '@/components/ButtonLink';
import { EmptyState } from '@/components/EmptyState';
import { Pagination } from '@/components/Pagination';
import { PaymentsTable } from '@/features/commerce/components/PaymentsTable';
import { useMyPayments } from '@/features/commerce/hooks/useMyPayments';
import './MyPaymentsPage.css';

const ITEM_LABEL = ['pago', 'pagos'];

const MyPaymentsPage = () => {
  const { payments, page, setPageNumber } = useMyPayments();

  return (
    <section className="my-payments-page">
      <h1 className="my-payments-page-title">Mis pagos</h1>
      {payments.length > 0 && (
        <>
          <PaymentsTable payments={payments} />
          <Pagination {...page} itemLabel={ITEM_LABEL} onPageChange={setPageNumber} />
        </>
      )}
      {payments.length === 0 && page.totalCount > 0 && (
        <EmptyState title="Esta página de pagos no existe">
          <Button onClick={() => setPageNumber(1)}>Ir a la primera página</Button>
        </EmptyState>
      )}
      {page.totalCount === 0 && (
        <EmptyState title="Todavía no hiciste pagos" text="Aquí verás los pagos de tu suscripción.">
          <ButtonLink to="/plans">Ver planes</ButtonLink>
        </EmptyState>
      )}
    </section>
  );
};

export default MyPaymentsPage;
