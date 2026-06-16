import type { Achievement } from '../services/achievementsApi';
import { getAchievements } from '../services/achievementsApi';

export async function getAchievementsRepository(): Promise<Achievement[]> {
  return getAchievements();
}
