// src/components/PageSection.jsx
import './PageSection.css';

/**
 * Pantalla con título, texto opcional y acciones a la derecha.
 * @param {{ title: string, subtitle?: string, actions?: import('react').ReactNode }} props
 */
export const PageSection = ({ title, subtitle = '', actions, children }) => (
  <section className="ui-page-section">
    <header className="ui-page-section-header">
      <div>
        <h1 className="ui-page-section-title">{title}</h1>
        {subtitle && <p className="ui-page-section-subtitle">{subtitle}</p>}
      </div>
      {actions}
    </header>
    {children}
  </section>
);
