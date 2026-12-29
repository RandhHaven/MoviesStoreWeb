// src/features/playback/services/PlaybackService.js
import { get } from '@/api/httpClient';

export default class PlaybackService {
  // GET api/profiles/{profileId}/playback?contentId= (película) o ?episodeId= -> PlaybackDto.
  // 403 si la cuenta no tiene una suscripción vigente.
  static getPlayback(profileId, { contentId, episodeId }, signal) {
    return get(`/api/profiles/${encodeURIComponent(profileId)}/playback`, {
      params: { contentId, episodeId },
      signal,
    });
  }

  // Archivo WebVTT del servidor de archivos. No usa httpClient: es otro sitio y no debe recibir el token.
  static async getSubtitleFile(url, signal) {
    const response = await fetch(url, { signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (!response.ok) throw new Error(`Subtitle error: ${response.status}`);
    return response.text();
  }
}
