import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderAppAtRoute } from '@/test/testUtils';

describe('Standard Error Pages (403, 404, 500)', () => {
  it('renders 403 Forbidden page cleanly', () => {
    renderAppAtRoute('/403');
    expect(screen.getByText('403')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Access Restricted/i })).toBeInTheDocument();
  });

  it('renders 404 Not Found page on /404 and unknown routes', () => {
    renderAppAtRoute('/non-existent-module-path');
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Page Not Found/i })).toBeInTheDocument();
  });

  it('renders 500 Server Error page cleanly', () => {
    renderAppAtRoute('/500');
    expect(screen.getByText('500')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Unexpected System Error/i })).toBeInTheDocument();
  });
});

