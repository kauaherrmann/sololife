import { useQuery } from '@tanstack/react-query';
import { getProfileRepository } from '../repositories/profileRepository';

export function useProfileQuery() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: getProfileRepository,
  });
}
