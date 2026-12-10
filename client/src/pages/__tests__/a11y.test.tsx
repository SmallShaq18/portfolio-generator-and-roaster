import { describe, it, expect, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { axe } from 'vitest-axe';
import * as matchers from 'vitest-axe/matchers';
import { ThemeProvider } from '../../lib/theme';
import { AppShell } from '../../components/layout/AppShell';
import LandingPage from '../HomePage';
import PrivacyNotice from '../PrivacyNotice';
import NotFound from '../NotFound';
import { CodeRoaster } from '../../components/Roaster';
import { Builder } from '../../components/Builder';
import { Preview } from '../../components/PortfolioPreview';
import type { PortfolioData } from '../../types/portfolio';
import { defaultAppState } from '../../types/portfolio';

expect.extend(matchers);

const data: PortfolioData = defaultAppState.data;

function renderInShell(ui: React.ReactNode, route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <AppShell>{ui}</AppShell>
      </ThemeProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = '';
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }) as unknown as MediaQueryList;
});

describe('UI5 axe checks — every page', () => {
  it('landing page has no violations', async () => {
    const { container } = renderInShell(<LandingPage />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('privacy page has no violations', async () => {
    const { container } = renderInShell(<PrivacyNotice />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('404 page has no violations', async () => {
    const { container } = renderInShell(<NotFound />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('roast page has no violations', async () => {
    const { container } = renderInShell(<CodeRoaster />, '/roast');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('builder (in shell) has no violations', async () => {
    const { container } = renderInShell(
      <Builder
        data={data}
        template="minimal"
        theme="dark"
        onDataChange={() => {}}
        onTemplateChange={() => {}}
        onThemeChange={() => {}}
        onExport={() => {}}
        isExporting={false}
      />,
      '/generator',
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('preview templates have no violations', async () => {
    for (const template of ['minimal', 'modern', 'creative'] as const) {
      const { container, unmount } = render(
        <Preview data={data} template={template} theme="dark" onTemplateChange={() => {}} onThemeChange={() => {}} />,
      );
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});
