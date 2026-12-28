// src/features/commerce/services/SubscriptionsService.js
import { get } from '@/api/httpClient';

const RESOURCE = '/api/commerce/subscriptions';

export default class SubscriptionsService {
  // GET api/commerce/subscriptions/me -> SubscriptionDto, o 404 si la cuenta nunca se suscribió
  static getCurrentSubscription(signal) {
    return get(`${RESOURCE}/me`, { signal });
  }
}
