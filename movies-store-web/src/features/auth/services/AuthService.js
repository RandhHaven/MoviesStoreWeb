// src/features/auth/services/AuthService.js
import { post } from '@/api/httpClient';

const RESOURCE = '/api/users';

export default class AuthService {
  // Devuelve el JWT firmado por la API.
  static signIn({ email, password }, signal) {
    return post(`${RESOURCE}/signin`, { email, password }, { signal, auth: false });
  }

  // Alta anónima de una cuenta. Devuelve Result: { succeeded, errors }.
  static register({ email, password }, signal) {
    return post(RESOURCE, { email, password }, { signal, auth: false });
  }
}
