import type { UserProgress } from '@/types/domain';
import { getProgress } from '../services/progressionApi';

export async function getProgressRepository(): Promise<UserProgress> {
  return getProgress();
}
