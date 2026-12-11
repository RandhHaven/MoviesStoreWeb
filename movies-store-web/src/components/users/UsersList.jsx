import React from 'react';
import './UsersList.css';
import { useUsers } from '../../hooks/useUsers';

const UsersList = () => {
  const { users, loading, error, reload } = useUsers();

  if (loading) {
    return <div className="users-list-container users-list-message">Cargando usuarios...</div>;
  }

  if (error) {
    return (
      <div className="users-list-container users-list-message" role="alert">
        <p>No se pudieron cargar los usuarios. Inténtalo de nuevo más tarde.</p>
        <button type="button" className="users-list-retry" onClick={() => reload().catch(() => {})}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="users-list-container">
      <h1 className="users-list-title">Usuarios</h1>
      {users.length === 0 ? (
        <p className="users-list-message">No hay usuarios registrados.</p>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Usuario</th>
              <th>Correo</th>
              <th>Habilitado</th>
              <th>Administrador</th>
              <th>Superusuario</th>
              <th>Bloqueado</th>
              <th>Rol</th>
              <th>Última actividad</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.userName}</td>
                <td>{user.email}</td>
                <td>{user.enabled ? 'Sí' : 'No'}</td>
                <td>{user.administrator ? 'Sí' : 'No'}</td>
                <td>{user.superuser ? 'Sí' : 'No'}</td>
                <td>{user.blocked ? 'Sí' : 'No'}</td>
                <td>{user.roleId}</td>
                <td>{user.lastActivity ? new Date(user.lastActivity).toLocaleString() : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UsersList;
