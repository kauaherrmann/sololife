import { api } from '@/services/api/client';
import type { UserProgress } from '@/types/domain';

export async function getProgress(): Promise<UserProgress> {
  const { data } = await api.get<UserProgress>('/progression');
  return data;
}
