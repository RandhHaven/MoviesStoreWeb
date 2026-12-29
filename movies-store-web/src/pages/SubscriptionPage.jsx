// src/pages/SubscriptionPage.jsx
import { Alert } from '@/components/Alert';
import { ButtonLink } from '@/components/ButtonLink';
import { EmptyState } from '@/components/EmptyState';
import { CancelSubscriptionDialog } from '@/features/commerce/components/CancelSubscriptionDialog';
import { SubscriptionCard } from '@/features/commerce/components/SubscriptionCard';
import { useSubscription } from '@/features/commerce/hooks/useSubscription';
import './SubscriptionPage.css';

const SubscriptionPage = () => {
  const { subscription, notice, dismissNotice, canceling, openCancel, closeCancel, handleCanceled } =
    useSubscription();

  return (
    <section className="subscription-page">
      <h1 className="subscription-page-title">Mi suscripción</h1>
      {notice && (
        <Alert variant="success" onClose={dismissNotice}>
          <span>{notice}</span>
        </Alert>
      )}

      {subscription ? (
        <SubscriptionCard subscription={subscription} onCancel={openCancel} />
      ) : (
        <EmptyState title="Todavía no tienes una suscripción" text="Elige un plan para ver películas y series.">
          <ButtonLink to="/plans" variant="danger">
            Ver planes
          </ButtonLink>
        </EmptyState>
      )}

      {canceling && (
        <CancelSubscriptionDialog subscription={subscription} onClose={closeCancel} onCanceled={handleCanceled} />
      )}
    </section>
  );
};

export default SubscriptionPage;
