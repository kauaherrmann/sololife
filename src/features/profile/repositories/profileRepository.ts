import type { UserProfile } from '@/types/domain';
import { getProfile } from '../services/profileApi';

export async function getProfileRepository(): Promise<UserProfile> {
  return getProfile();
}
