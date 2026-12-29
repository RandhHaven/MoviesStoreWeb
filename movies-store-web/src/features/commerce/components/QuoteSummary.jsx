// src/features/commerce/components/QuoteSummary.jsx
import { DUES_LABELS } from '@/constants/commerce';
import { formatMoney } from '@/utils/formatMoney';
import './QuoteSummary.css';

/** Desglose del precio. Sin cotización (quote null) muestra el precio del plan y qué falta para el total. */
export const QuoteSummary = ({ plan, quote = null, loading = false }) => {
  const money = (amount) => formatMoney(amount, plan.currency);

  return (
    <div className="quote-summary" aria-busy={loading}>
      <h2 className="quote-summary-title">Resumen</h2>
      <dl className="quote-summary-list">
        <dt>Precio</dt>
        <dd>{money(quote?.price ?? plan.price)}</dd>
        {quote?.discountAmount > 0 && (
          <>
            <dt>
              {quote.promotionName ?? 'Descuento'} (-{quote.discountPercentage} %)
            </dt>
            <dd>-{money(quote.discountAmount)}</dd>
          </>
        )}
        {quote?.dues > 1 && (
          <>
            <dt>Interés ({quote.interestPercentage} %)</dt>
            <dd>{money(quote.interestAmount)}</dd>
          </>
        )}
        {quote && (
          <>
            <dt className="quote-summary-total">Total</dt>
            <dd className="quote-summary-total">{money(quote.total)}</dd>
          </>
        )}
      </dl>
      <p className="quote-summary-note" role="status">
        {quote && `${DUES_LABELS[quote.dues] ?? `${quote.dues} cuotas`} de ${money(quote.dueAmount)}`}
        {!quote && (loading ? 'Calculando el total...' : 'Elige cómo pagar para ver el total.')}
      </p>
    </div>
  );
};
