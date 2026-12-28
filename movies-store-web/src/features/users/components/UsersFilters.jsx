// src/features/users/components/UsersFilters.jsx
import { Input, Select } from '@/components/Input';
import { ACCOUNT_STATUS_LABELS, ROLE_LABELS } from '@/constants/accounts';
import './UsersFilters.css';

export const UsersFilters = ({ search = '', status = '', role = '', onChange }) => (
  <div className="users-filters">
    <Input
      className="users-filters-search"
      type="search"
      name="search"
      placeholder="Buscar por correo"
      aria-label="Buscar por correo"
      value={search}
      onChange={onChange}
    />
    <Select
      name="status"
      aria-label="Filtrar por estado"
      placeholder="Todos los estados"
      options={ACCOUNT_STATUS_LABELS}
      value={status}
      onChange={onChange}
    />
    <Select
      name="role"
      aria-label="Filtrar por rol"
      placeholder="Todos los roles"
      options={ROLE_LABELS}
      value={role}
      onChange={onChange}
    />
  </div>
);
