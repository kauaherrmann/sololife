import { api } from '@/services/api/client';
import type { Mission } from '@/types/domain';

export async function getMissions(): Promise<Mission[]> {
  const { data } = await api.get<Mission[]>('/missions');
  return data;
}
