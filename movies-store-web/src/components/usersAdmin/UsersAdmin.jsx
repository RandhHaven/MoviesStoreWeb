import './UsersAdmin.css'
import React, { useEffect, useState } from 'react';
import {
  ACCOUNT_STATUS,
  ACCOUNT_STATUS_LABELS,
  ACCOUNT_STATUS_REASON_LABELS,
  ROLES,
  ROLE_LABELS,
} from '../../constants/accounts';
import { useAuth } from '../../hooks/useAuth';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { useUsers } from '../../hooks/useUsers';
import { UserStatusDialog } from './UserStatusDialog';

const PAGE_SIZE = 10;

const STATUS_BADGE_CLASS = {
  [ACCOUNT_STATUS.ACTIVE]: 'users-admin-badge-active',
  [ACCOUNT_STATUS.BLOCKED]: 'users-admin-badge-blocked',
  [ACCOUNT_STATUS.DISABLED]: 'users-admin-badge-disabled',
};

const SUCCESS_MESSAGES = {
  [ACCOUNT_STATUS.ACTIVE]: 'reactivada',
  [ACCOUNT_STATUS.BLOCKED]: 'bloqueada',
  [ACCOUNT_STATUS.DISABLED]: 'inhabilitada',
};

// Acciones posibles según el estado actual de la cuenta.
const ACTIONS_BY_STATUS = {
  [ACCOUNT_STATUS.ACTIVE]: [
    { status: ACCOUNT_STATUS.BLOCKED, label: 'Bloquear' },
    { status: ACCOUNT_STATUS.DISABLED, label: 'Inhabilitar' },
  ],
  [ACCOUNT_STATUS.BLOCKED]: [
    { status: ACCOUNT_STATUS.ACTIVE, label: 'Reactivar' },
    { status: ACCOUNT_STATUS.DISABLED, label: 'Inhabilitar' },
  ],
  [ACCOUNT_STATUS.DISABLED]: [{ status: ACCOUNT_STATUS.ACTIVE, label: 'Reactivar' }],
};

const formatDate = (value) => (value ? new Date(value).toLocaleString() : '—');

// Solo se administran consumidores; ni administradores ni la cuenta propia.
const canManage = (account, currentUserId) =>
  account.id !== currentUserId &&
  account.roles.includes(ROLES.CONSUMER) &&
  !account.roles.includes(ROLES.ADMINISTRATOR);

const loadErrorMessage = (error) => {
  if (error.status === 403) return 'Tu sesión no tiene permisos de administrador. Cierra sesión y vuelve a entrar.';
  if (error.status && error.status < 502) return 'No se pudieron cargar las cuentas. Inténtalo de nuevo.';
  return 'No hay conexión con el servidor de MoviesStore.';
};

export const UsersAdmin = () => {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [role, setRole] = useState(ROLES.CONSUMER);
  const [pageNumber, setPageNumber] = useState(1);
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState(null);

  const debouncedSearch = useDebouncedValue(search.trim());
  const { users, totalCount, totalPages, loading, error, reload } = useUsers({
    search: debouncedSearch,
    status,
    role,
    pageNumber,
    pageSize: PAGE_SIZE,
  });

  // Un filtro nuevo vuelve a la primera página.
  useEffect(() => setPageNumber(1), [debouncedSearch, status, role]);

  const handleSaved = (updated) => {
    setNotice(`Cuenta de ${updated.email} ${SUCCESS_MESSAGES[updated.status]}.`);
    setDialog(null);
    reload().catch(() => {});
  };

  return (
    <section className="users-admin">
      <header className="users-admin-header">
        <div>
          <h1 className="users-admin-title">Cuentas de usuario</h1>
          <p className="users-admin-subtitle">
            Bloquea o inhabilita cuentas de consumidores, por ejemplo por falta de pago, y reactívalas cuando corresponda.
          </p>
        </div>
      </header>

      <div className="users-admin-filters">
        <input
          className="users-admin-input users-admin-search"
          type="search"
          placeholder="Buscar por correo"
          aria-label="Buscar por correo"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          className="users-admin-input"
          aria-label="Filtrar por estado"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="">Todos los estados</option>
          {Object.entries(ACCOUNT_STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <select
          className="users-admin-input"
          aria-label="Filtrar por rol"
          value={role}
          onChange={(event) => setRole(event.target.value)}
        >
          <option value="">Todos los roles</option>
          {Object.entries(ROLE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {notice && (
        <div className="users-admin-notice" role="status">
          <span>{notice}</span>
          <button type="button" className="users-admin-notice-close" onClick={() => setNotice(null)} aria-label="Cerrar aviso">
            ×
          </button>
        </div>
      )}

      {error ? (
        <div className="users-admin-alert" role="alert">
          <span>{loadErrorMessage(error)}</span>
          <button type="button" className="users-admin-button" onClick={() => reload().catch(() => {})}>
            Reintentar
          </button>
        </div>
      ) : (
        <div className={`users-admin-table-wrapper${loading ? ' users-admin-loading' : ''}`} aria-busy={loading}>
          <table className="users-admin-table">
            <thead>
              <tr>
                <th>Correo</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Motivo</th>
                <th>Último cambio</th>
                <th aria-label="Acciones" />
              </tr>
            </thead>
            <tbody>
              {users.map((account) => (
                <tr key={account.id}>
                  <td className="users-admin-email">{account.email}</td>
                  <td>{account.roles.map((name) => ROLE_LABELS[name] ?? name).join(', ') || '—'}</td>
                  <td>
                    <span className={`users-admin-badge ${STATUS_BADGE_CLASS[account.status] ?? ''}`}>
                      {ACCOUNT_STATUS_LABELS[account.status] ?? account.status}
                    </span>
                  </td>
                  <td>
                    {account.statusReason ? ACCOUNT_STATUS_REASON_LABELS[account.statusReason] : '—'}
                    {account.statusNote && <span className="users-admin-note">{account.statusNote}</span>}
                  </td>
                  <td className="users-admin-date">{formatDate(account.statusChangedAt)}</td>
                  <td className="users-admin-actions">
                    {canManage(account, user?.id)
                      ? (ACTIONS_BY_STATUS[account.status] ?? []).map((action) => (
                          <button
                            key={action.status}
                            type="button"
                            className={`users-admin-button users-admin-button-small${
                              action.status === ACCOUNT_STATUS.ACTIVE ? ' users-admin-button-primary' : ''
                            }`}
                            onClick={() => {
                              setNotice(null);
                              setDialog({ account, targetStatus: action.status });
                            }}
                          >
                            {action.label}
                          </button>
                        ))
                      : <span className="users-admin-muted">—</span>}
                  </td>
                </tr>
              ))}
              {!loading && users.length === 0 && (
                <tr>
                  <td colSpan={6} className="users-admin-empty">
                    No hay cuentas que coincidan con los filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <footer className="users-admin-pagination">
        <span className="users-admin-muted">
          {totalCount} {totalCount === 1 ? 'cuenta' : 'cuentas'}
          {totalPages > 1 && ` · página ${pageNumber} de ${totalPages}`}
        </span>
        {totalPages > 1 && (
          <div className="users-admin-pagination-buttons">
            <button
              type="button"
              className="users-admin-button users-admin-button-small"
              onClick={() => setPageNumber((page) => page - 1)}
              disabled={pageNumber <= 1 || loading}
            >
              Anterior
            </button>
            <button
              type="button"
              className="users-admin-button users-admin-button-small"
              onClick={() => setPageNumber((page) => page + 1)}
              disabled={pageNumber >= totalPages || loading}
            >
              Siguiente
            </button>
          </div>
        )}
      </footer>

      {dialog && (
        <UserStatusDialog
          account={dialog.account}
          targetStatus={dialog.targetStatus}
          onClose={() => setDialog(null)}
          onSaved={handleSaved}
        />
      )}
    </section>
  );
};
