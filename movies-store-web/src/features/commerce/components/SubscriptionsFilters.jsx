// src/features/commerce/components/SubscriptionsFilters.jsx
import { Checkbox } from '@/components/Checkbox';
import { Input, Select } from '@/components/Input';
import { SUBSCRIPTION_SEARCH_MAX_LENGTH } from '../utils/adminFilters';
import './AdminFilters.css';

export const SubscriptionsFilters = ({
  search = '',
  planId = '',
  onlyCurrent = true,
  planOptions = {},
  onSearchChange,
  onPlanChange,
  onOnlyCurrentChange,
}) => (
  <div className="admin-filters">
    <Input
      className="admin-filters-search"
      type="search"
      placeholder="Buscar cuenta"
      aria-label="Buscar cuenta"
      maxLength={SUBSCRIPTION_SEARCH_MAX_LENGTH}
      value={search}
      onChange={onSearchChange}
    />
    <Select
      aria-label="Filtrar por plan"
      placeholder="Todos los planes"
      options={planOptions}
      value={planId}
      onChange={onPlanChange}
    />
    <Checkbox label="Solo vigentes" checked={onlyCurrent} onChange={onOnlyCurrentChange} />
  </div>
);
