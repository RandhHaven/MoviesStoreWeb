// src/app/loaders/consumptionLoaders.js
import { profileStorage } from '@/api/profileStorage';
import { ROLES } from '@/constants/accounts';
import SubscriptionsService from '@/features/commerce/services/SubscriptionsService';
import ProfilesService from '@/features/profiles/services/ProfilesService';
import { MAX_PROFILES_WITHOUT_SUBSCRIPTION } from '@/features/profiles/utils/profileRules';
import { nullIfNotFound } from '@/utils/nullIfNotFound';
import { optional } from './optional';
import { withRole } from './withSession';

// Límite de perfiles de la cuenta. Es un dato secundario: si falla devuelve null y decide la API al crear.
const getMaxProfiles = async (signal) => {
  const subscription = await optional(nullIfNotFound(SubscriptionsService.getCurrentSubscription(signal)));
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
