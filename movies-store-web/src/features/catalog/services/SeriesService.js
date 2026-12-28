// src/features/catalog/services/SeriesService.js
import { get } from '@/api/httpClient';

const RESOURCE = '/api/catalog/series';

export default class SeriesService {
  // GET api/catalog/series/{id} -> SeriesDto, con temporadas y episodios ordenados
  static getSeriesById(id, signal) {
    return get(`${RESOURCE}/${encodeURIComponent(id)}`, { signal });
  }
}
