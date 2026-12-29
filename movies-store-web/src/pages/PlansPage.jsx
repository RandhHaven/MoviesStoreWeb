// src/pages/PlansPage.jsx
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/EmptyState';
import { PlanCard } from '@/features/commerce/components/PlanCard';
import { usePlans } from '@/features/commerce/hooks/usePlans';
import { formatDate } from '@/utils/formatDate';
import './PlansPage.css';

const PlansPage = () => {
  const { plans, subscription, canSubscribe } = usePlans();

  return (
    <section className="plans-page">
      <h1 className="plans-page-title">Elige tu plan</h1>
      {subscription && (
        <p className="plans-page-note">
          Tienes el plan {subscription.plan.name} hasta el {formatDate(subscription.currentPeriodEnd)}. Para cambiar de
          plan, espera a que venza. <Link to="/account/subscription">Ver mi suscripción</Link>
        </p>
      )}

      {plans.length === 0 ? (
        <EmptyState title="Todavía no hay planes disponibles" text="Vuelve a intentarlo más tarde." />
      ) : (
        <div className="plans-page-list">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              current={subscription?.plan.id === plan.id}
              canSubscribe={canSubscribe}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default PlansPage;
