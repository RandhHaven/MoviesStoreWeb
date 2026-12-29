// src/features/commerce/components/PaymentsTableRow.jsx
import { useState } from 'react';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { PAYMENT_STATUS, PAYMENT_STATUS_LABELS } from '@/constants/commerce';
import { formatDate } from '@/utils/formatDate';
import { formatMoney } from '@/utils/formatMoney';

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
export const PaymentsTableRow = ({ payment }) => {
  const [open, setOpen] = useState(false);
  const approved = payment.status === PAYMENT_STATUS.APPROVED;

  return (
    <>
      <tr>
        <td>{formatDate(payment.dateCreated)}</td>
        <td>{payment.planCode}</td>
        <td>{payment.paymentMethodCode}</td>
        <td>{payment.dues}</td>
        <td>{formatMoney(payment.total, payment.currency)}</td>
        <td>
          <Badge variant={approved ? 'success' : 'danger'}>{PAYMENT_STATUS_LABELS[payment.status]}</Badge>
        </td>
        <td className="payments-table-action">
          <Button size="small" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
            {open ? 'Ocultar' : 'Detalle'}
          </Button>
        </td>
      </tr>
      {open && (
        <tr>
          <td colSpan={7}>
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
