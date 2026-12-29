// src/features/commerce/services/PaymentMethodsService.js
import { get } from '@/api/httpClient';

const RESOURCE = '/api/configuration/payment-methods';

export default class PaymentMethodsService {
  // GET api/configuration/payment-methods -> { list: MethodPaymentDto[] }
  static getPaymentMethods(signal) {
    return get(RESOURCE, { signal });
  }
}
