import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../../../lib/theme';
import { AppShell } from '../AppShell';

function renderShell() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <ThemeProvider>
        <AppShell><h1>Page heading</h1><p>Content</p></AppShell>
      </ThemeProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = '';
  window.matchMedia = (query: string) => ({
    matches: query.includes('dark'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }) as unknown as MediaQueryList;
});

describe('AppShell', () => {
  it('renders landmarks, skip link, nav and footer privacy link', () => {
    renderShell();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getAllByRole('navigation').length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main-content');
    expect(screen.getAllByRole('link', { name: 'Privacy Notice' }).length).toBeGreaterThan(0);
    expect(screen.getByText('Page heading')).toBeInTheDocument();
  });

  it('mobile menu opens, closes on Escape and returns focus', async () => {
    renderShell();
    const btn = screen.getByRole('button', { name: 'Open navigation menu' });
    await userEvent.click(btn);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(btn).toHaveFocus();
  });

  it('theme toggle persists choice to localStorage and flips html class', async () => {
    renderShell();
    const toggle = screen.getByRole('switch');
    const before = toggle.getAttribute('aria-checked');
    await userEvent.click(toggle);
    expect(toggle.getAttribute('aria-checked')).not.toBe(before);
    const stored = localStorage.getItem('roaster-theme');
    expect(['light', 'dark']).toContain(stored);
    expect(document.documentElement.classList.contains(stored as string)).toBe(true);
  });

  it('respects saved theme over system preference', () => {
    localStorage.setItem('roaster-theme', 'light');
    renderShell();
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
    expect(document.documentElement.classList.contains('light')).toBe(true);
  });
});
