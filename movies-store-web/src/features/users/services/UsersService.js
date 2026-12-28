// src/features/users/services/UsersService.js
import { get, put } from '@/api/httpClient';

const RESOURCE = '/api/users';

export default class UsersService {
  // GET api/users (solo administradores) -> PaginatedList<AccountDto>
  static getUsers({ search, status, role, pageNumber = 1, pageSize = 10 } = {}, signal) {
    return get(RESOURCE, { params: { search, status, role, pageNumber, pageSize }, signal });
  }

  // GET api/users/{id} (solo administradores) -> AccountDto
  static getUserById(id, signal) {
    return get(`${RESOURCE}/${encodeURIComponent(id)}`, { signal });
  }

  // GET api/users/me -> AccountDto del usuario autenticado
  static getCurrentUser(signal) {
    return get(`${RESOURCE}/me`, { signal });
  }

  // PUT api/users/{id}/status (solo administradores) -> AccountDto
  static updateUserStatus(id, { status, reason, note }) {
    return put(`${RESOURCE}/${encodeURIComponent(id)}/status`, { id, status, reason, note });
  }
}
