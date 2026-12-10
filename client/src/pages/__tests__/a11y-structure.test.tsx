import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router';
import { ThemeProvider } from '../../lib/theme';
import { AppShell } from '../../components/layout/AppShell';
import LandingPage from '../HomePage';
import PrivacyNotice from '../PrivacyNotice';
import NotFound from '../NotFound';
import ScrollToTop from '../../components/ScrollToTop';

function renderApp(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <ScrollToTop />
        <AppShell>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/privacy" element={<PrivacyNotice />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppShell>
      </ThemeProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = '';
  window.scrollTo = () => {};
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }) as unknown as MediaQueryList;
});

describe('UI5 structural accessibility', () => {
  it.each([
    ['/', 'landing'],
    ['/privacy', 'privacy'],
    ['/missing', '404'],
  ])('route %s (%s) has exactly one main, one banner, one contentinfo', (route) => {
    renderApp(route);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
  });

  it('heading order never skips a level on the landing page', () => {
    const { container } = renderApp('/');
    const levels = Array.from(container.querySelectorAll('h1,h2,h3,h4,h5,h6')).map((h) =>
      Number(h.tagName[1]),
    );
    expect(levels[0]).toBe(1);
    for (let i = 1; i < levels.length; i++) {
      // Headings may go up freely; descending deeper than +1 is a skip.
      expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
    }
  });

  it('focus moves to main after navigating to a new route', async () => {
    renderApp('/');
    const main = screen.getByRole('main');
    await userEvent.click(screen.getAllByRole('link', { name: /privacy notice/i })[0]);
    expect(main).toHaveFocus();
  });

  it('no information is conveyed by colour alone on score/severity text', () => {
    const { container } = renderApp('/');
    // Every element whose colour changes state must also carry text.
    container.querySelectorAll('[class*="text-"]').forEach((el) => {
      if (el.textContent && el.textContent.trim().length > 0) return;
      expect(el.getAttribute('aria-label') || el.getAttribute('aria-hidden')).toBeTruthy();
    });
  });
});
