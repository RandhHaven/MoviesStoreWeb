// src/features/commerce/components/PlansTable.jsx
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Table } from '@/components/Table';
import { MEDIA_QUALITY_LABELS } from '@/constants/catalog';
import { BILLING_PERIOD_LABELS } from '@/constants/commerce';
import { formatMoney } from '@/utils/formatMoney';

const COLUMNS = [
  { key: 'code', label: 'Código' },
  { key: 'name', label: 'Nombre' },
  { key: 'price', label: 'Precio' },
  { key: 'period', label: 'Período' },
  { key: 'quality', label: 'Calidad' },
  { key: 'profiles', label: 'Perfiles' },
  { key: 'status', label: 'Estado' },
  { key: 'actions', srLabel: 'Acciones' },
];

/** Planes activos e inactivos con sus acciones. Cada acción recibe el plan. */
export const PlansTable = ({ plans = [], onEdit, onChangeStatus, onDelete }) => (
  <Table columns={COLUMNS}>
    {plans.map((plan) => (
      <tr key={plan.id}>
        <td>{plan.code}</td>
        <td>{plan.name}</td>
        <td>{formatMoney(plan.price, plan.currency)}</td>
        <td>{BILLING_PERIOD_LABELS[plan.billingPeriodMonths]}</td>
        <td>{MEDIA_QUALITY_LABELS[plan.maxQuality]}</td>
        <td>{plan.maxProfiles}</td>
        <td>
          <Badge variant={plan.active ? 'success' : 'muted'}>{plan.active ? 'Activo' : 'Inactivo'}</Badge>
        </td>
        <td className="ui-table-actions">
          <Button size="small" onClick={() => onEdit(plan)} aria-label={`Editar ${plan.name}`}>
            Editar
          </Button>
          <Button
            size="small"
            onClick={() => onChangeStatus(plan)}
            aria-label={`${plan.active ? 'Desactivar' : 'Activar'} ${plan.name}`}
          >
            {plan.active ? 'Desactivar' : 'Activar'}
          </Button>
          <Button size="small" onClick={() => onDelete(plan)} aria-label={`Borrar ${plan.name}`}>
            Borrar
          </Button>
        </td>
      </tr>
    ))}
  </Table>
);
