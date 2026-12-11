import { post } from '../api/httpClient';

const RESOURCE = '/api/users';

export default class AuthService {
  // Devuelve el JWT firmado por la API.
  static signIn({ email, password }, signal) {
    return post(`${RESOURCE}/signin`, { email, password }, { signal, auth: false });
  }
}
