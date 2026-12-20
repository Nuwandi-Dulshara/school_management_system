import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY } from '@/app/ThemeProvider';
import { LANGUAGE_STORAGE_KEY } from '@/config/i18n';
import * as systemService from '@/services/systemService';
import { renderAppAtRoute } from '@/test/testUtils';

describe('Theme switching and trilingual i18n (English, Sinhala, Tamil)', () => {
  it('switches between Light and Dark modes and persists preference', async () => {
    vi.spyOn(systemService, 'fetchSystemStatus').mockResolvedValue({
      applicationName: 'EduSphere',
      version: '0.1.0',
      status: 'UP',
      timestamp: '2026-12-20T01:00:00Z',
    });

    const user = userEvent.setup();
    renderAppAtRoute('/', 'light');

    expect(document.documentElement.classList.contains('light')).toBe(true);

    const themeButtons = screen.getAllByRole('button', { name: /Switch theme/i });
    await user.click(themeButtons[0]);

    const darkMenuItem = await screen.findByRole('menuitem', { name: /Dark/i });
    await user.click(darkMenuItem);

    await waitFor(() => {
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    });
  });

  it('switches UI translations dynamically across English, Sinhala, and Tamil', async () => {
    vi.spyOn(systemService, 'fetchSystemStatus').mockResolvedValue({
      applicationName: 'EduSphere',
      version: '0.1.0',
      status: 'UP',
      timestamp: '2026-12-20T01:00:00Z',
    });

    const user = userEvent.setup();
    renderAppAtRoute('/');

    // Switch to Sinhala (si)
    const langButtons = screen.getAllByRole('button', { name: /Select language/i });
    await user.click(langButtons[0]);
    const sinhalaItem = await screen.findByRole('menuitem', { name: /සිංහල/i });
    await user.click(sinhalaItem);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('si');
      expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('si');
      expect(
        screen.getByRole('heading', {
          name: /නවීන අධ්‍යාපනය සඳහා ඒකාබද්ධ පාසල් කළමනාකරණ පද්ධතිය/i,
        }),
      ).toBeInTheDocument();
    });

    // Switch to Tamil (ta)
    const siLangButtons = screen.getAllByRole('button', { name: /භාෂාව තෝරන්න/i });
    await user.click(siLangButtons[0]);
    const tamilItem = await screen.findByRole('menuitem', { name: /தமிழ்/i });
    await user.click(tamilItem);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('ta');
      expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('ta');
      expect(
        screen.getByRole('heading', {
          name: /நவீன கல்விக்கான ஒருங்கிணைந்த பாடசாலை முகாமைத்துவ முறைமை/i,
        }),
      ).toBeInTheDocument();
    });
  });
});

