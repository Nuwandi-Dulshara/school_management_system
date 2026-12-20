import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { AxiosAdapter, InternalAxiosRequestConfig } from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { SystemStatusCard } from '@/features/system/SystemStatusCard';
import { CORRELATION_ID_HEADER, createApiClient } from '@/lib/apiClient';
import * as systemService from '@/services/systemService';
import { renderWithProviders } from '@/test/testUtils';
import { ApiClientError } from '@/types/api';

describe('API Client and Loading / Error UI States', () => {
  it('injects X-Correlation-ID header and maps backend ApiErrorResponse to ApiClientError', async () => {
    let capturedHeaders: InternalAxiosRequestConfig['headers'] | undefined;

    const mockAdapter: AxiosAdapter = async (config) => {
      capturedHeaders = config.headers;
      return Promise.reject({
        isAxiosError: true,
        config,
        response: {
          status: 400,
          statusText: 'Bad Request',
          headers: { 'x-correlation-id': 'cid-backend-123' },
          config,
          data: {
            success: false,
            message: 'Request validation failed',
            errorCode: 'VALIDATION_ERROR',
            errors: [{ field: 'client', message: 'invalid format' }],
            correlationId: 'cid-backend-123',
            timestamp: '2026-12-20T01:00:00Z',
          },
        },
      });
    };

    const client = createApiClient('http://localhost:8080/api/v1');
    client.defaults.adapter = mockAdapter;

    await expect(client.get('/system/status')).rejects.toMatchObject({
      name: 'ApiClientError',
      status: 400,
      errorCode: 'VALIDATION_ERROR',
      correlationId: 'cid-backend-123',
    });

    expect(capturedHeaders?.get(CORRELATION_ID_HEADER)).toBeTruthy();
    expect(capturedHeaders?.get('Accept-Language')).toBe('en');
  });

  it('displays loading skeleton while pending and error state with retry when backend fails', async () => {
    let rejectPromise!: (reason?: unknown) => void;
    const pendingPromise = new Promise<never>((_, reject) => {
      rejectPromise = reject;
    });

    const spy = vi
      .spyOn(systemService, 'fetchSystemStatus')
      .mockReturnValueOnce(pendingPromise)
      .mockResolvedValueOnce({
        applicationName: 'EduSphere',
        version: '0.1.0',
        status: 'UP',
        timestamp: '2026-12-20T01:05:00Z',
      });

    const user = userEvent.setup();
    renderWithProviders(<SystemStatusCard />);

    // Verify loading state
    expect(screen.getByTestId('system-status-skeleton')).toBeInTheDocument();
    expect(screen.getByText(/Verifying backend connectivity/i)).toBeInTheDocument();

    // Trigger failure
    rejectPromise(
      new ApiClientError({
        message: 'Service is temporarily unavailable',
        status: 503,
        errorCode: 'SERVICE_UNAVAILABLE',
        correlationId: 'cid-err-503',
      }),
    );

    // Verify error state
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
      expect(screen.getByText(/Service is temporarily unavailable/i)).toBeInTheDocument();
      expect(screen.getByText(/cid-err-503/i)).toBeInTheDocument();
    });

    // Click Retry and verify recovery
    const retryButtons = screen.getAllByRole('button', { name: /Retry Check/i });
    await user.click(retryButtons[retryButtons.length - 1]);

    await waitFor(() => {
      expect(spy).toHaveBeenCalledTimes(2);
      expect(screen.getByText('Operational')).toBeInTheDocument();
    });
  });
});

