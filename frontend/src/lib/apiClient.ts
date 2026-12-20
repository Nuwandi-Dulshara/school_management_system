import axios, { AxiosError, type AxiosInstance } from 'axios';
import { appEnv } from '@/config/env';
import i18n from '@/config/i18n';
import { ApiClientError, type ApiErrorResponse } from '@/types/api';
import { generateCorrelationId } from '@/utils/correlation';

export const CORRELATION_ID_HEADER = 'X-Correlation-ID';

export function createApiClient(baseURL: string = appEnv.apiBaseUrl): AxiosInstance {
  const client = axios.create({
    baseURL,
    timeout: 15000,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.request.use((config) => {
    config.headers.set(CORRELATION_ID_HEADER, generateCorrelationId());
    config.headers.set('Accept-Language', i18n.language || 'en');
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiErrorResponse>) => {
      if (error.response?.data && typeof error.response.data === 'object') {
        const payload = error.response.data;
        return Promise.reject(
          new ApiClientError({
            message: payload.message || 'Request failed',
            status: error.response.status,
            errorCode: payload.errorCode || 'HTTP_ERROR',
            errors: payload.errors ?? [],
            correlationId:
              payload.correlationId ||
              (error.response.headers[CORRELATION_ID_HEADER.toLowerCase()] as string | undefined),
          }),
        );
      }

      return Promise.reject(
        new ApiClientError({
          message: error.message || 'Network error while communicating with EduSphere API',
          status: error.response?.status ?? 0,
          errorCode: 'NETWORK_ERROR',
        }),
      );
    },
  );

  return client;
}

export const apiClient = createApiClient();

