// src/pages/UsersPage.jsx
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';
import { Pagination } from '@/components/Pagination';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { UserStatusDialog } from '@/features/users/components/UserStatusDialog';
import { UsersFilters } from '@/features/users/components/UsersFilters';
import { UsersTable } from '@/features/users/components/UsersTable';
import { useUsersAdmin } from '@/features/users/hooks/useUsersAdmin';
import './UsersPage.css';

const ITEM_LABEL = ['cuenta', 'cuentas'];

const UsersPage = () => {
  const { user } = useAuth();
  const { filters, users, page, loading, errorMessage, dialog, notice, ...actions } = useUsersAdmin();

  return (
    <section className="users-page">
      <header>
        <h1 className="users-page-title">Cuentas de usuario</h1>
        <p className="users-page-subtitle">
          Bloquea o inhabilita cuentas de consumidores, por ejemplo por falta de pago, y reactívalas cuando corresponda.
        </p>
      </header>

      <UsersFilters {...filters} onChange={actions.handleFilterChange} />

      {notice && (
        <Alert variant="success" onClose={actions.dismissNotice}>
          <span>{notice}</span>
        </Alert>
      )}

      {errorMessage ? (
        <Alert>
          <span>{errorMessage}</span>
          <Button onClick={actions.retry}>Reintentar</Button>
        </Alert>
      ) : (
        <UsersTable
          users={users}
          currentUserId={user?.id}
          loading={loading}
          onChangeStatus={actions.openStatusDialog}
        />
      )}

      <Pagination {...page} itemLabel={ITEM_LABEL} loading={loading} onPageChange={actions.setPageNumber} />

      {dialog && (
        <UserStatusDialog
          account={dialog.account}
          targetStatus={dialog.targetStatus}
          onClose={actions.closeStatusDialog}
          onSaved={actions.handleStatusSaved}
        />
      )}
    </section>
  );
};

export default UsersPage;
