// src/features/ratings/services/RatingsService.js
import { del, get, put } from '@/api/httpClient';

const ownRating = (profileId, contentId) =>
  `/api/profiles/${encodeURIComponent(profileId)}/ratings/${encodeURIComponent(contentId)}`;
const contentResource = (contentId) => `/api/catalog/contents/${encodeURIComponent(contentId)}`;

export default class RatingsService {
  // GET api/catalog/contents/{contentId}/ratings -> PaginatedList<ContentRatingDto>, las más recientes primero
  static getContentRatings(contentId, { pageNumber = 1, pageSize = 10 } = {}, signal) {
    return get(`${contentResource(contentId)}/ratings`, { params: { pageNumber, pageSize }, signal });
  }

  // GET api/catalog/contents/{contentId}/rating-summary -> { averageScore, ratingCount }
  static getRatingSummary(contentId, signal) {
    return get(`${contentResource(contentId)}/rating-summary`, { signal });
  }

  // GET api/profiles/{profileId}/ratings/{contentId} -> ContentRatingDto, o 404 si el perfil no lo valoró
  static getRating(profileId, contentId, signal) {
    return get(ownRating(profileId, contentId), { signal });
  }

  // PUT api/profiles/{profileId}/ratings/{contentId} -> ContentRatingDto. Crea o reemplaza
  static updateRating(profileId, contentId, { score, review }) {
    return put(ownRating(profileId, contentId), { score, review });
  }

  // DELETE api/profiles/{profileId}/ratings/{contentId} -> 204, o 404 si no existía
  static deleteRating(profileId, contentId) {
    return del(ownRating(profileId, contentId));
  }
}
