import { useQuery } from '@tanstack/react-query';
import { getAchievementsRepository } from '../repositories/achievementsRepository';

export function useAchievementsQuery() {
  return useQuery({
    queryKey: ['achievements'],
    queryFn: getAchievementsRepository,
  });
}
