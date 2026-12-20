import { useQuery } from '@tanstack/react-query';
import { fetchSystemStatus } from '@/services/systemService';

export const SYSTEM_STATUS_QUERY_KEY = ['system', 'status'] as const;

export function useSystemStatus() {
  return useQuery({
    queryKey: SYSTEM_STATUS_QUERY_KEY,
    queryFn: fetchSystemStatus,
  });
}

