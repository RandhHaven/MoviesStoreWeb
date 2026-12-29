// src/features/commerce/components/PaymentsTableRow.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { PAYMENT_STATUS, PAYMENT_STATUS_LABELS } from '@/constants/commerce';
import { formatDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';
import { accountPaymentsPath, shortAccountId } from '../utils/adminFilters';

const details = (payment) => {
  const money = (amount) => formatMoney(amount, payment.currency);
  const approved = payment.status === PAYMENT_STATUS.APPROVED;

  return [
    // Un pago rechazado no cubrió ningún período.
    ['Período', approved && `${formatDate(payment.periodStart)} – ${formatDate(payment.periodEnd)}`],
    ['Precio', money(payment.price)],
    ['Promoción', payment.promotionName],
    ['Descuento', payment.discountAmount > 0 && `-${money(payment.discountAmount)}`],
    ['Interés', payment.interestAmount > 0 && money(payment.interestAmount)],
    ['Banco', payment.bankCode],
    ['Referencia', payment.gatewayReference],
  ].filter(([, value]) => value);
};

/** Fila de un pago; el botón despliega el desglose. */
export const PaymentsTableRow = ({ payment, showAccount = false, columnCount = 7 }) => {
  const [open, setOpen] = useState(false);
  const approved = payment.status === PAYMENT_STATUS.APPROVED;
  // Se cobró pero el alta no llegó a guardarse: puede requerir una revisión manual (RN-18).
  const needsReview = showAccount && approved && !payment.subscriptionId;

  return (
    <>
      <tr className={needsReview ? 'payments-table-review' : undefined}>
        <td>{formatDate(payment.dateCreated)}</td>
        {showAccount && (
          <td>
            <Link
              to={accountPaymentsPath(payment.accountId)}
              className="payments-table-account"
              title={payment.accountId}
              aria-label={`Ver solo los pagos de la cuenta ${payment.accountId}`}
            >
              {shortAccountId(payment.accountId)}
            </Link>
          </td>
        )}
        <td>{payment.planCode}</td>
        <td>{payment.paymentMethodCode}</td>
        <td>{payment.dues}</td>
        <td>{formatMoney(payment.total, payment.currency)}</td>
        <td className="payments-table-status">
          <Badge variant={approved ? 'success' : 'danger'}>{PAYMENT_STATUS_LABELS[payment.status]}</Badge>
          {needsReview && <Badge variant="accent">Sin suscripción</Badge>}
        </td>
        <td className="ui-table-actions">
          <Button size="small" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
            {open ? 'Ocultar' : 'Detalle'}
          </Button>
        </td>
      </tr>
      {open && (
        <tr>
          <td colSpan={columnCount}>
            <dl className="payments-table-details">
              {details(payment).map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </td>
        </tr>
      )}
    </>
  );
};
