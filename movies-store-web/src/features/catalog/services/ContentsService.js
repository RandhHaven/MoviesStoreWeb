// src/features/catalog/services/ContentsService.js
import { get } from '@/api/httpClient';

const RESOURCE = '/api/catalog/contents';

export default class ContentsService {
  // GET api/catalog/contents -> PaginatedList<ContentSummaryDto>. Sin rol de administrador, solo lo publicado
  static getContents({ search, contentType, genreId, pageNumber = 1, pageSize = 20 } = {}, signal) {
    return get(RESOURCE, { params: { search, contentType, genreId, pageNumber, pageSize }, signal });
  }
}
