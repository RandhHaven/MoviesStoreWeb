// src/features/catalog/services/GenresService.js
import { get } from '@/api/httpClient';

const RESOURCE = '/api/catalog/genres';

export default class GenresService {
  // GET api/catalog/genres -> { list: GenreDto[] }
  static getGenres({ onlyActive = false } = {}, signal) {
    return get(RESOURCE, { params: { onlyActive }, signal });
  }
}
