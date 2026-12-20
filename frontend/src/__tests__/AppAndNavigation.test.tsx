import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import * as systemService from '@/services/systemService';
import { renderAppAtRoute } from '@/test/testUtils';

describe('Application rendering, PublicLayout, and Navigation', () => {
  it('renders the homepage hero, regional configuration, and public navigation', async () => {
    vi.spyOn(systemService, 'fetchSystemStatus').mockResolvedValue({
      applicationName: 'EduSphere',
      version: '0.1.0',
      status: 'UP',
      timestamp: '2026-12-20T01:00:00Z',
    });

    renderAppAtRoute('/');

    expect(
      screen.getByRole('heading', {
        name: /Unified Enterprise School Management for Modern Education/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole('navigation', { name: /Primary navigation/i })).toBeInTheDocument();
    expect(screen.getByText('Asia/Colombo')).toBeInTheDocument();
    expect(screen.getByText('LKR')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('v0.1.0')).toBeInTheDocument();
    });
  });

  it('navigates cleanly to future public placeholder pages and login foundation', async () => {
    vi.spyOn(systemService, 'fetchSystemStatus').mockResolvedValue({
      applicationName: 'EduSphere',
      version: '0.1.0',
      status: 'UP',
      timestamp: '2026-12-20T01:00:00Z',
    });

    const user = userEvent.setup();
    renderAppAtRoute('/');

    const nav = screen.getByRole('navigation', { name: /Primary navigation/i });
    const aboutLinks = screen.getAllByRole('link', { name: 'About' });
    const primaryAboutLink = aboutLinks.find((el) => nav.contains(el)) ?? aboutLinks[0];
    await user.click(primaryAboutLink);

    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(
      screen.getByText(/Scheduled for Phase 03 – Public Website & CMS/i),
    ).toBeInTheDocument();

    const loginLinks = screen.getAllByRole('link', { name: /Portal Login/i });
    await user.click(loginLinks[0]);

    expect(screen.getByText(/EduSphere Portal Sign-In/i)).toBeInTheDocument();
    expect(screen.getByText(/Phase 01 Security Baseline Active/i)).toBeInTheDocument();
  });

  it('guards protected /dashboard routes by redirecting unauthenticated access to /403', () => {
    renderAppAtRoute('/dashboard');
    expect(screen.getByRole('heading', { name: /Access Restricted/i })).toBeInTheDocument();
    expect(screen.getByText('403')).toBeInTheDocument();
  });
});

