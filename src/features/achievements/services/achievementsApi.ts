import { api } from '@/services/api/client';

export interface Achievement {
  id: string;
  title: string;
  unlocked: boolean;
}

export async function getAchievements(): Promise<Achievement[]> {
  const { data } = await api.get<Achievement[]>('/achievements');
  return data;
}
