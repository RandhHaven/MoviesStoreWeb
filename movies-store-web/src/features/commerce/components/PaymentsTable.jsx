// src/features/commerce/components/PaymentsTable.jsx
import { Table } from '@/components/Table';
import { PaymentsTableRow } from './PaymentsTableRow';
import './PaymentsTable.css';

const COLUMNS = [
  { key: 'date', label: 'Fecha' },
  { key: 'account', label: 'Cuenta' },
  { key: 'plan', label: 'Plan' },
  { key: 'method', label: 'Medio' },
  { key: 'dues', label: 'Cuotas' },
  { key: 'total', label: 'Total' },
  { key: 'status', label: 'Estado' },
  { key: 'detail', srLabel: 'Detalle' },
];

const OWN_COLUMNS = COLUMNS.filter(({ key }) => key !== 'account');

/**
 * Pagos con su desglose.
 * @param {{ payments?: object[], showAccount?: boolean }} props showAccount: vista de administración, con la
 *   cuenta y el aviso de los cobros sin suscripción
 */
export const PaymentsTable = ({ payments = [], showAccount = false }) => {
  const columns = showAccount ? COLUMNS : OWN_COLUMNS;

  return (
    <Table columns={columns}>
      {payments.map((payment) => (
        <PaymentsTableRow
          key={payment.id}
          payment={payment}
          showAccount={showAccount}
          columnCount={columns.length}
        />
      ))}
    </Table>
  );
};
