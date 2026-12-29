// src/components/RouteError.jsx
import { Link, useNavigate, useRouteError } from 'react-router-dom';
import { UNKNOWN_FIELD_MESSAGE } from '@/constants/apiMessages';
import { apiErrorMessage } from '@/utils/apiErrorMessage';
import { apiFieldErrors } from '@/utils/apiFieldErrors';
import { Button } from './Button';
import './RouteError.css';

const UNEXPECTED_MESSAGE = 'No pudimos mostrar esta pantalla. Inténtalo de nuevo.';

const STATUS_MESSAGES = {
  403: 'No tienes permisos para ver esta pantalla.',
  404: 'No encontramos lo que buscas. Puede que ya no esté disponible.',
};

// Un 400 que la API explica (título no apto para el perfil) se muestra traducido; el resto, según el estado.
const apiMessage = (error) =>
  Object.values(apiFieldErrors(error)).find((message) => message !== UNKNOWN_FIELD_MESSAGE) ??
  apiErrorMessage(error, STATUS_MESSAGES[error.status] ?? UNEXPECTED_MESSAGE);

// errorElement de las rutas: error al renderizar o al descargar una página.
export const RouteError = () => {
  const error = useRouteError();
  const navigate = useNavigate();
  const isApiError = error?.name === 'ApiError';

  return (
    <section className="ui-route-error" role="alert">
      <h1 className="ui-route-error-title">Algo salió mal</h1>
      <p className="ui-route-error-text">
        {isApiError ? apiMessage(error) : UNEXPECTED_MESSAGE}
      </p>
      <div className="ui-route-error-actions">
        <Button variant="primary" onClick={() => navigate(0)}>
          Reintentar
        </Button>
        <Link to="/" className="ui-route-error-link">
          Ir al inicio
        </Link>
      </div>
    </section>
  );
};
