import { apiClient } from '@/lib/apiClient';
import type { ApiResponse } from '@/types/api';
import type { SystemStatusData } from '@/types/system';

export async function fetchSystemStatus(): Promise<SystemStatusData> {
  const response = await apiClient.get<ApiResponse<SystemStatusData>>('/system/status', {
    params: { client: 'web_frontend' },
  });
  return response.data.data;
}

