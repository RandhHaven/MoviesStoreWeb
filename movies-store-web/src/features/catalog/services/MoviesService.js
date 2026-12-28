// src/features/catalog/services/MoviesService.js
import { get } from '@/api/httpClient';

const RESOURCE = '/api/catalog/movies';

export default class MoviesService {
  // GET api/catalog/movies/{id} -> MovieDto
  static getMovieById(id, signal) {
    return get(`${RESOURCE}/${encodeURIComponent(id)}`, { signal });
  }
}
