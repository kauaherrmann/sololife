import { useQuery } from '@tanstack/react-query';
import { getProgressRepository } from '../repositories/progressionRepository';

export function useProgressQuery() {
  return useQuery({
    queryKey: ['progress'],
    queryFn: getProgressRepository,
  });
}
