// src/features/commerce/services/PlansService.js
import { get } from '@/api/httpClient';

const RESOURCE = '/api/commerce/plans';

export default class PlansService {
  // GET api/commerce/plans -> { list: SubscriptionPlanDto[] }, del más barato al más caro. Es pública
  static getPlans({ onlyActive } = {}, signal) {
    return get(RESOURCE, { params: { onlyActive }, signal });
  }

  // GET api/commerce/plans/{id} -> SubscriptionPlanDto, o 404 si no está activo
  static getPlanById(id, signal) {
    return get(`${RESOURCE}/${encodeURIComponent(id)}`, { signal });
  }

  // GET api/commerce/plans/{id}/quote -> PaymentQuoteDto. No reserva el precio
  static getPlanQuote(id, { paymentMethod, bank, dues }, signal) {
    return get(`${RESOURCE}/${encodeURIComponent(id)}/quote`, { params: { paymentMethod, bank, dues }, signal });
  }
}
