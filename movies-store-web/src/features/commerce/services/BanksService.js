// src/features/commerce/services/BanksService.js
import { get } from '@/api/httpClient';

const RESOURCE = '/api/configuration/banks';

export default class BanksService {
  // GET api/configuration/banks -> { list: BankDto[] }, incluye los inactivos
  static getBanks(signal) {
    return get(RESOURCE, { signal });
  }
}
