// src/components/Table.jsx
import './Table.css';

/**
 * Tabla con desplazamiento horizontal propio. Las filas (<tr>) van en children.
 * @param {{ columns?: Array<{ key: string, label?: string, srLabel?: string }> }} props
 *   srLabel: nombre para lectores de pantalla de una columna sin título visible
 */
export const Table = ({ columns = [], children }) => (
  <div className="ui-table-wrapper">
    <table className="ui-table">
      <thead>
        <tr>
          {columns.map(({ key, label = '', srLabel }) => (
            <th key={key} aria-label={srLabel}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);
