// src/features/users/components/UsersTable.jsx
import { classNames } from '@/utils/classNames';
import { UsersTableRow } from './UsersTableRow';
import './UsersTable.css';

export const UsersTable = ({ users = [], currentUserId = null, loading = false, onChangeStatus }) => (
  <div className={classNames('users-table-wrapper', loading && 'users-table-loading')} aria-busy={loading}>
    <table className="users-table">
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
          <UsersTableRow
            key={account.id}
            account={account}
            currentUserId={currentUserId}
            onChangeStatus={onChangeStatus}
          />
        ))}
        {!loading && users.length === 0 && (
          <tr>
            <td colSpan={6} className="users-table-empty">
              No hay cuentas que coincidan con los filtros.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);
