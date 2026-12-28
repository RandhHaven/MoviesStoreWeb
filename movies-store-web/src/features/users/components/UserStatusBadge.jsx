// src/features/users/components/UserStatusBadge.jsx
import { ACCOUNT_STATUS, ACCOUNT_STATUS_LABELS } from '@/constants/accounts';
import { classNames } from '@/utils/classNames';
import './UserStatusBadge.css';

const STATUS_CLASS = {
  [ACCOUNT_STATUS.ACTIVE]: 'user-status-badge-active',
  [ACCOUNT_STATUS.BLOCKED]: 'user-status-badge-blocked',
  [ACCOUNT_STATUS.DISABLED]: 'user-status-badge-disabled',
};

export const UserStatusBadge = ({ status }) => (
  <span className={classNames('user-status-badge', STATUS_CLASS[status])}>
    {ACCOUNT_STATUS_LABELS[status] ?? status}
  </span>
);
