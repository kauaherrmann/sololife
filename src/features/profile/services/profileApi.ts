import { api } from '@/services/api/client';
import type { UserProfile } from '@/types/domain';

export async function getProfile(): Promise<UserProfile> {
  const { data } = await api.get<UserProfile>('/users/profile');
  return data;
}
