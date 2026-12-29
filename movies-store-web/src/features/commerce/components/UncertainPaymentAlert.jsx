// src/features/commerce/components/UncertainPaymentAlert.jsx
import { Alert } from '@/components/Alert';
import { Button } from '@/components/Button';

/** Aviso cuando no se sabe si el cobro se hizo: hay que comprobarlo antes de volver a pagar. */
export const UncertainPaymentAlert = ({ verifying = false, verifyFailed = false, onVerify }) => (
  <Alert>
    <span>
      {verifyFailed
        ? 'Todavía no pudimos comprobar el pago. Inténtalo de nuevo en unos minutos.'
        : 'Se cortó la comunicación y no sabemos si el pago se hizo. Compruébalo antes de volver a pagar.'}
    </span>
    <Button size="small" onClick={onVerify} disabled={verifying}>
      {verifying ? 'Comprobando...' : 'Comprobar'}
    </Button>
  </Alert>
);
