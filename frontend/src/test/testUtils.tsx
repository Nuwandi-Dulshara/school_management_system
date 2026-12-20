import type { ReactNode } from 'react';
import { QueryClient } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProviders } from '@/app/AppProviders';
import type { ThemeMode } from '@/hooks/useTheme';
import { AppRouter } from '@/routes/AppRouter';

export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
      },
    },
  });
}

export function renderAppAtRoute(initialRoute = '/', defaultTheme: ThemeMode = 'light') {
  const client = createTestQueryClient();
  return render(
    <AppProviders client={client} defaultTheme={defaultTheme}>
      <MemoryRouter
        initialEntries={[initialRoute]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRouter />
      </MemoryRouter>
    </AppProviders>,
  );
}

export function renderWithProviders(ui: ReactNode, initialRoute = '/') {
  const client = createTestQueryClient();
  return render(
    <AppProviders client={client} defaultTheme="light">
      <MemoryRouter
        initialEntries={[initialRoute]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        {ui}
      </MemoryRouter>
    </AppProviders>,
  );
}
