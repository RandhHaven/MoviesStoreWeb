// src/features/commerce/services/PaymentsService.js
import { get } from '@/api/httpClient';

const RESOURCE = '/api/commerce/payments';

export default class PaymentsService {
  // GET api/commerce/payments/me -> PaginatedList<PaymentDto>, aprobados y rechazados, lo último primero
  static getMyPayments({ pageNumber = 1, pageSize = 10 } = {}, signal) {
    return get(`${RESOURCE}/me`, { params: { pageNumber, pageSize }, signal });
  }

  // GET api/commerce/payments (solo administradores) -> PaginatedList<PaymentDto>. from y to: aaaa-mm-dd, incluidos
  static getPayments({ status, from, to, accountId, pageNumber = 1, pageSize = 10 } = {}, signal) {
    return get(RESOURCE, { params: { status, from, to, accountId, pageNumber, pageSize }, signal });
  }
}
