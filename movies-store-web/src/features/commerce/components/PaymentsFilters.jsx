// src/features/commerce/components/PaymentsFilters.jsx
import { Button } from '@/components/Button';
import { Input, Select } from '@/components/Input';
import { PAYMENT_STATUS_LABELS } from '@/constants/commerce';
import './AdminFilters.css';

/** Filtros de pagos. accountName: cuenta elegida desde Suscripciones; vacío si no se filtra. */
export const PaymentsFilters = ({
  status = '',
  from = '',
  to = '',
  accountName = '',
  onStatusChange,
  onFromChange,
  onToChange,
  onAccountClear,
}) => (
  <div className="admin-filters">
    <Select
      aria-label="Filtrar por estado"
      placeholder="Todos los estados"
      options={PAYMENT_STATUS_LABELS}
      value={status}
      onChange={onStatusChange}
    />
    <label className="admin-filters-date">
      Desde
      <Input type="date" value={from} onChange={onFromChange} />
    </label>
    <label className="admin-filters-date">
      Hasta
      <Input type="date" value={to} onChange={onToChange} />
    </label>
    {accountName && (
      <span className="admin-filters-account">
        Cuenta: <strong>{accountName}</strong>
        <Button size="small" onClick={onAccountClear} aria-label="Quitar el filtro por cuenta">
          ✕
        </Button>
      </span>
    )}
  </div>
);
