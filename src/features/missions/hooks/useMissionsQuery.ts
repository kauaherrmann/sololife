import { useQuery } from '@tanstack/react-query';
import { getMissionsRepository } from '../repositories/missionsRepository';

export function useMissionsQuery() {
  return useQuery({
    queryKey: ['missions'],
    queryFn: getMissionsRepository,
  });
}
