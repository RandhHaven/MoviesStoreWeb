// src/features/commerce/components/SubscriptionsTable.jsx
import { ButtonLink } from '@/components/ButtonLink';
import { Table } from '@/components/Table';
import { formatDate } from '@/utils/formatDate';
import { accountPaymentsPath, shortAccountId } from '../utils/adminFilters';
import { SubscriptionBadge } from './SubscriptionBadge';

const COLUMNS = [
  { key: 'account', label: 'Cuenta' },
  { key: 'plan', label: 'Plan' },
  { key: 'start', label: 'Desde' },
  { key: 'end', label: 'Hasta' },
  { key: 'status', label: 'Estado' },
  { key: 'actions', srLabel: 'Acciones' },
];

/** Suscripciones de todas las cuentas. Es de consulta: la API no deja que el administrador las modifique. */
export const SubscriptionsTable = ({ subscriptions = [] }) => (
  <Table columns={COLUMNS}>
    {subscriptions.map((subscription) => {
      const { id, accountId, userName, plan, startDate, currentPeriodEnd } = subscription;
      const account = userName ?? shortAccountId(accountId);

      return (
        <tr key={id}>
          <td>{account}</td>
          <td>{plan.name}</td>
          <td>{formatDate(startDate)}</td>
          <td>{formatDate(currentPeriodEnd)}</td>
          <td>
            <SubscriptionBadge subscription={subscription} />
          </td>
          <td className="ui-table-actions">
            <ButtonLink to={accountPaymentsPath(accountId)} size="small" label={`Ver pagos de ${account}`}>
              Ver pagos
            </ButtonLink>
          </td>
        </tr>
      );
    })}
  </Table>
);
