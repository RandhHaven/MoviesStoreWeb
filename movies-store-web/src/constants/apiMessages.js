// src/constants/apiMessages.js
// Traducción de los mensajes de validación de MoviesStoreApi (clave: texto exacto de la API).

export const API_MESSAGES = {
  // Perfiles
  'The account has reached the maximum number of profiles.': 'Llegaste al máximo de perfiles de tu plan.',
  'A profile with the same name already exists in the account.': 'Ya tienes un perfil con ese nombre.',
  'The profile name must be 50 characters or fewer.': 'El nombre admite hasta 50 caracteres.',
  'A kids profile cannot have an age rating above Plus7.': 'Un perfil infantil admite hasta +7.',
  // Contenido
  "The content is not available for the profile's age rating.": 'Este título no está disponible para tu perfil.',
  'A series is played by episode (EpisodeId).': 'Las series se ven por episodio: elige uno desde su detalle.',
  // Pagos y suscripción
  'The payment method does not exist.': 'El medio de pago no existe.',
  'The bank does not exist or is not active.': 'El banco no está disponible.',
  'The number of dues is not allowed for this payment method.':
    'Ese medio de pago no permite esa cantidad de cuotas.',
  'The payment was rejected.': 'El pago fue rechazado. Prueba con otro medio.',
  'The account already has a current subscription.': 'Ya tienes una suscripción vigente.',
  'The plan is not active.': 'Este plan ya no está disponible.',
  // Planes
  'The plan has subscriptions or payments. Deactivate it instead.':
    'El plan está en uso. Desactívalo en lugar de borrarlo.',
  'A plan with the same code already exists.': 'Ya existe un plan con ese código.',
  'The plan code must be 20 characters or fewer.': 'El código admite hasta 20 caracteres.',
  'The billing period must be 1, 3, 6 or 12 months.': 'El período debe ser de 1, 3, 6 o 12 meses.',
  'The currency must be a three-letter ISO 4217 code.': 'La moneda debe ser un código de tres letras.',
};

export const UNKNOWN_FIELD_MESSAGE = 'Revisa este dato.';
