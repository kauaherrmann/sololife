import type { Mission } from '@/types/domain';
import { getMissions } from '../services/missionsApi';

export async function getMissionsRepository(): Promise<Mission[]> {
  return getMissions();
}
