// src/features/playback/services/WatchProgressService.js
import { get } from '@/api/httpClient';

const resource = (profileId) => `/api/profiles/${encodeURIComponent(profileId)}`;

export default class WatchProgressService {
  // GET api/profiles/{profileId}/continue-watching -> { list: WatchProgressDto[] }, hasta 20
  static getContinueWatching(profileId, signal) {
    return get(`${resource(profileId)}/continue-watching`, { signal });
  }

  // GET api/profiles/{profileId}/history -> PaginatedList<WatchProgressDto>, lo último visto primero
  static getHistory(profileId, { pageNumber = 1, pageSize = 10 } = {}, signal) {
    return get(`${resource(profileId)}/history`, { params: { pageNumber, pageSize }, signal });
  }
}
