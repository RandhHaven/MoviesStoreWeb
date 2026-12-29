// src/pages/CheckoutPage.jsx
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { ButtonLink } from '@/components/ButtonLink';
import { PaymentFields } from '@/features/commerce/components/PaymentFields';
import { QuoteSummary } from '@/features/commerce/components/QuoteSummary';
import { UncertainPaymentAlert } from '@/features/commerce/components/UncertainPaymentAlert';
import { useCheckout } from '@/features/commerce/hooks/useCheckout';
import { renewedPeriodEnd } from '@/features/commerce/utils/commerceRules';
import { formatDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const checkout = useCheckout();
  const { plan, subscription, quotation, payment, busy, message } = checkout;
  const { quote } = quotation;

  if (!plan) return null;

  return (
    <form className="checkout-page" onSubmit={checkout.handleSubmit}>
      <header>
        <h1 className="checkout-page-title">{subscription ? `Renovar ${plan.name}` : `Suscribirte a ${plan.name}`}</h1>
        {subscription && (
          <p className="checkout-page-text">Tu acceso se extiende hasta el {formatDate(renewedPeriodEnd(subscription))}.</p>
        )}
      </header>

      {payment.uncertain && (
        <UncertainPaymentAlert
          verifying={payment.verifying}
          verifyFailed={payment.verifyFailed}
          onVerify={payment.verify}
        />
      )}
      {payment.discarded && <Alert>El pago no se registró. Puedes intentarlo de nuevo.</Alert>}
      {message && (
        <Alert>
          <span>{message}</span>
          {quotation.error && (
            <Button size="small" onClick={quotation.retry}>
              Reintentar
            </Button>
          )}
        </Alert>
      )}

      <div className="checkout-page-columns">
        <div className="checkout-page-panel">
          <PaymentFields
            values={checkout.values}
            errors={checkout.errors}
            methodOptions={checkout.methodOptions}
            bankOptions={checkout.bankOptions}
            disabled={busy}
            onChange={checkout.handleChange}
          />
        </div>
        <div className="checkout-page-panel">
          <QuoteSummary plan={plan} quote={quote} loading={quotation.loading} />
          <div className="checkout-page-actions">
            {!busy && <ButtonLink to={checkout.backTo}>Cancelar</ButtonLink>}
            <Button type="submit" variant="danger" disabled={!quote || busy}>
              {payment.paying && 'Procesando...'}
              {!payment.paying && (quote ? `Pagar ${formatMoney(quote.total, quote.currency)}` : 'Pagar')}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default CheckoutPage;
