// src/features/playback/services/WatchProgressService.js
import { get } from '@/api/httpClient';

export default class WatchProgressService {
  // GET api/profiles/{profileId}/continue-watching -> { list: WatchProgressDto[] }, hasta 20
  static getContinueWatching(profileId, signal) {
    return get(`/api/profiles/${encodeURIComponent(profileId)}/continue-watching`, { signal });
  }
}
