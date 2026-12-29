// src/features/commerce/components/PaymentsTable.jsx
import { PaymentsTableRow } from './PaymentsTableRow';
import './PaymentsTable.css';

export const PaymentsTable = ({ payments = [] }) => (
  <div className="payments-table-wrapper">
    <table className="payments-table">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Plan</th>
          <th>Medio</th>
          <th>Cuotas</th>
          <th>Total</th>
          <th>Estado</th>
          <th aria-label="Detalle" />
        </tr>
      </thead>
      <tbody>
        {payments.map((payment) => (
          <PaymentsTableRow key={payment.id} payment={payment} />
        ))}
      </tbody>
    </table>
  </div>
);
