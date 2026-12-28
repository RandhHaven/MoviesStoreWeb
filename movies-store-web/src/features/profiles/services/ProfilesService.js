// src/features/profiles/services/ProfilesService.js
import { del, get, post, put } from '@/api/httpClient';

const RESOURCE = '/api/profiles';

export default class ProfilesService {
  // GET api/profiles -> { list: ProfileDto[] } de la cuenta autenticada
  static getProfiles(signal) {
    return get(RESOURCE, { signal });
  }

  // POST api/profiles -> id del perfil creado
  static createProfile({ name, avatarUrl, isKids, maxAgeRating, language }) {
    return post(RESOURCE, { name, avatarUrl, isKids, maxAgeRating, language });
  }

  // PUT api/profiles/{id} -> ProfileDto
  static updateProfile(id, { name, avatarUrl, isKids, maxAgeRating, language }) {
    return put(`${RESOURCE}/${encodeURIComponent(id)}`, { id, name, avatarUrl, isKids, maxAgeRating, language });
  }

  // DELETE api/profiles/{id} -> 204. Borra también su lista, progreso y valoraciones
  static deleteProfile(id) {
    return del(`${RESOURCE}/${encodeURIComponent(id)}`);
  }
}
