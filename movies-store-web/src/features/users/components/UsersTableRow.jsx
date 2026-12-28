// src/features/users/components/UsersTableRow.jsx
import { Button } from '@/components/Button';
import { ACCOUNT_STATUS, ACCOUNT_STATUS_REASON_LABELS, ROLE_LABELS } from '@/constants/accounts';
import { formatDateTime } from '@/utils/formatDate';
import { getAccountActions } from '../utils/accountStatusActions';
import { UserStatusBadge } from './UserStatusBadge';

export const UsersTableRow = ({ account, currentUserId = null, onChangeStatus }) => {
  const actions = getAccountActions(account, currentUserId);

  return (
    <tr>
      <td className="users-table-email">{account.email}</td>
      <td>{account.roles.map((name) => ROLE_LABELS[name] ?? name).join(', ') || '—'}</td>
      <td>
        <UserStatusBadge status={account.status} />
      </td>
      <td>
        {account.statusReason ? ACCOUNT_STATUS_REASON_LABELS[account.statusReason] : '—'}
        {account.statusNote && <span className="users-table-note">{account.statusNote}</span>}
      </td>
      <td className="users-table-date">{formatDateTime(account.statusChangedAt)}</td>
      <td className="users-table-actions">
        {actions.length === 0 && <span className="users-table-muted">—</span>}
        {actions.map(({ status, label }) => (
          <Button
            key={status}
            size="small"
            variant={status === ACCOUNT_STATUS.ACTIVE ? 'primary' : 'default'}
            onClick={() => onChangeStatus(account, status)}
          >
            {label}
          </Button>
        ))}
      </td>
    </tr>
  );
};
