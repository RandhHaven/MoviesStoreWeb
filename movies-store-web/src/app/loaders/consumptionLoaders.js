// src/app/loaders/consumptionLoaders.js
import { profileStorage } from '@/api/profileStorage';
import { ROLES } from '@/constants/accounts';
import PlaybackService from '@/features/playback/services/PlaybackService';
import WatchProgressService from '@/features/playback/services/WatchProgressService';
import ProfilesService from '@/features/profiles/services/ProfilesService';
import { MAX_PROFILES_WITHOUT_SUBSCRIPTION } from '@/features/profiles/utils/profileRules';
import WatchlistService from '@/features/watchlist/services/WatchlistService';
import { readRequestFilters } from '@/utils/queryFilters';
import { getOptionalSubscription } from './commerceLoaders';
import { withProfile } from './withProfile';
import { withRole } from './withSession';

// Límite de perfiles de la cuenta. Es un dato secundario: si falla devuelve null y decide la API al crear.
const getMaxProfiles = async (signal) => {
  const subscription = await getOptionalSubscription(signal);
  if (subscription === undefined) return null;
  return subscription?.isCurrent ? subscription.plan.maxProfiles : MAX_PROFILES_WITHOUT_SUBSCRIPTION;
};

export const profilesLoader = withRole(ROLES.CONSUMER, async ({ request, user }) => {
  const [{ list: profiles }, maxProfiles] = await Promise.all([
    ProfilesService.getProfiles(request.signal),
    getMaxProfiles(request.signal),
  ]);
  profileStorage.sync(user.id, profiles);

  return { profiles, maxProfiles };
});

export const myListLoader = withProfile(async ({ request, profile }) => {
  const { list: contents } = await WatchlistService.getWatchlist(profile.id, request.signal);
  return { contents };
});

export const historyLoader = withProfile(({ request, profile }) => {
  const { pageNumber } = readRequestFilters(request);
  return WatchProgressService.getHistory(profile.id, { pageNumber }, request.signal);
});

// Película (movieId) o episodio (episodeId). El rol ya se comprobó: un 403 es la falta de suscripción vigente.
export const watchLoader = withProfile(async ({ request, params: { movieId, episodeId }, profile }) => {
  try {
    const playback = await PlaybackService.getPlayback(profile.id, { contentId: movieId, episodeId }, request.signal);
    return { profile, playback };
  } catch (error) {
    if (error.status !== 403) throw error;
    return { profile, playback: null };
  }
});
