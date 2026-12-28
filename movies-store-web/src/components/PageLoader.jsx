// src/components/PageLoader.jsx
import './PageLoader.css';

// Espera mientras se descarga una página (fallback de <Suspense>).
export const PageLoader = () => (
  <div className="ui-page-loader" role="status">
    Cargando...
  </div>
);
