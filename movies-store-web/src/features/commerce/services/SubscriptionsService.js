// src/features/commerce/services/SubscriptionsService.js
import { get, post } from '@/api/httpClient';

const RESOURCE = '/api/commerce/subscriptions';

export default class SubscriptionsService {
  // GET api/commerce/subscriptions/me -> SubscriptionDto, o 404 si la cuenta nunca se suscribió
  static getCurrentSubscription(signal) {
    return get(`${RESOURCE}/me`, { signal });
  }

  // GET api/commerce/subscriptions (solo administradores) -> PaginatedList<SubscriptionDto>, con userName
  static getSubscriptions({ search, planId, onlyCurrent, pageNumber = 1, pageSize = 10 } = {}, signal) {
    return get(RESOURCE, { params: { search, planId, onlyCurrent, pageNumber, pageSize }, signal });
  }

  // POST api/commerce/subscriptions -> SubscriptionDto. Cobra el primer período
  static createSubscription({ planId, paymentMethod, bank, dues }) {
    return post(RESOURCE, { planId, paymentMethod, bank, dues });
  }

  // POST api/commerce/subscriptions/me/renew -> SubscriptionDto. Cobra un período más
  static renewSubscription({ paymentMethod, bank, dues }) {
    return post(`${RESOURCE}/me/renew`, { paymentMethod, bank, dues });
  }

  // POST api/commerce/subscriptions/me/cancel -> SubscriptionDto. El acceso sigue hasta el fin del período
  static cancelSubscription() {
    return post(`${RESOURCE}/me/cancel`);
  }
}
