// src/features/watchlist/services/WatchlistService.js
import { del, get, put } from '@/api/httpClient';

const resource = (profileId) => `/api/profiles/${encodeURIComponent(profileId)}/watchlist`;

export default class WatchlistService {
  // GET api/profiles/{profileId}/watchlist -> { list: ContentSummaryDto[] }, lo último agregado primero
  static getWatchlist(profileId, signal) {
    return get(resource(profileId), { signal });
  }

  // PUT api/profiles/{profileId}/watchlist/{contentId} -> 204, también si ya estaba
  static addContent(profileId, contentId) {
    return put(`${resource(profileId)}/${encodeURIComponent(contentId)}`);
  }

  // DELETE api/profiles/{profileId}/watchlist/{contentId} -> 204, aunque no estuviera
  static deleteContent(profileId, contentId) {
    return del(`${resource(profileId)}/${encodeURIComponent(contentId)}`);
  }
}
