// src/features/commerce/services/PlansService.js
import { del, get, post, put } from '@/api/httpClient';

const RESOURCE = '/api/commerce/plans';

export default class PlansService {
  // GET api/commerce/plans -> { list: SubscriptionPlanDto[] }, del más barato al más caro. Es pública;
  // los inactivos solo le llegan al administrador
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

  // POST api/commerce/plans (solo administradores) -> id del plan
  static createPlan(plan) {
    return post(RESOURCE, plan);
  }

  // PUT api/commerce/plans/{id} (solo administradores) -> SubscriptionPlanDto. Reemplaza todos los campos
  static updatePlan(id, plan) {
    return put(`${RESOURCE}/${encodeURIComponent(id)}`, { ...plan, id });
  }

  // DELETE api/commerce/plans/{id} (solo administradores) -> 204, o 400 si tiene suscripciones o pagos
  static deletePlan(id) {
    return del(`${RESOURCE}/${encodeURIComponent(id)}`);
  }
}
