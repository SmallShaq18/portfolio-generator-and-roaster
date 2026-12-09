import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { CodeRoaster } from '../Roaster';
import { getFriendlyErrorMessage } from '../../utils/api';

const hostile = '<img src=x onerror=alert(1)><script>alert(2)</script>';

function roastResponse(overrides: Record<string, unknown> = {}) {
  return {
    tone: 'professional',
    source: 'groq',
    scores: { overall: 4, readability: 6, security: 3 },
    burns: [hostile],
    fixes: [{
      title: hostile, description: 'Why it matters text', severity: 'high',
      beforeSnippet: '<b>before</b>', afterSnippet: '<i>after</i>',
    }],
    verdict: hostile,
    summary: 'summary',
    cringeScore: 4,
    positives: [], issues: [], priorities: [],
    timestamp: Date.now(),
    ...overrides,
  };
}

function renderRoaster() {
  return render(<MemoryRouter><CodeRoaster /></MemoryRouter>);
}

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('Roaster render states', () => {
  it('shows input, counter, clear, tone radios, Turnstile and submit', () => {
    renderRoaster();
    expect(screen.getByLabelText(/Your code/)).toBeInTheDocument();
    expect(screen.getByText('0/5000')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Clear' })).toBeDisabled();
    expect(screen.getByRole('radiogroup', { name: 'Select Review Tone:' })).toBeInTheDocument();
    expect(document.querySelector('#cf-turnstile-widget')).not.toBeNull();
    expect(screen.getByRole('button', { name: /Roast Me/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Show History \(0\)/ })).toBeInTheDocument();
  });

  it('counter tracks typing and clear empties the input', async () => {
    const user = userEvent.setup();
    renderRoaster();
    const input = screen.getByLabelText(/Your code/);
    await user.type(input, 'hello');
    expect(screen.getByText('5/5000')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(input).toHaveValue('');
    expect(screen.getByText('0/5000')).toBeInTheDocument();
  });

  it('empty submit shows friendly error with role=alert and does not fetch', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    renderRoaster();
    await user.click(screen.getByRole('button', { name: /Roast Me/ }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Please paste some code first!');
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

describe('Roaster loading and results', () => {
  it('shows skeleton + aria-live status while loading', async () => {
    const user = userEvent.setup();
    let resolveFetch: (v: Response) => void = () => {};
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      () => new Promise<Response>((r) => { resolveFetch = r; }),
    );
    renderRoaster();
    await user.type(screen.getByLabelText(/Your code/), 'const x = 1;');
    await user.click(screen.getByRole('button', { name: /Roast Me/ }));
    expect(screen.getByRole('status', { name: 'Loading roast results' })).toBeInTheDocument();
    expect(screen.getByText('Roasting your code...')).toBeInTheDocument();
    resolveFetch({ ok: true, status: 200, json: async () => roastResponse() } as Response);
    expect(await screen.findByText('Roast Verdict')).toBeInTheDocument();
  });

  it('renders scores with text values, burns, fixes, before/after, verdict and card preview', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true, status: 200, json: async () => roastResponse(),
    } as Response);
    renderRoaster();
    await user.type(screen.getByLabelText(/Your code/), 'const x = 1;');
    await user.click(screen.getByRole('button', { name: /Roast Me/ }));

    expect(await screen.findByText('Roast Verdict')).toBeInTheDocument();
    expect(screen.getAllByText('Fair (Needs Refactoring)').length).toBeGreaterThan(0);
    expect(screen.getByRole('progressbar', { name: 'Overall' })).toHaveAttribute('aria-valuenow', '4');
    expect(screen.getByRole('progressbar', { name: 'Security' })).toHaveAttribute('aria-valuetext', '3 out of 10');
    expect(screen.getByText('Before:')).toBeInTheDocument();
    expect(screen.getByText('After:')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Copy snippet' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Download shareable PNG roast card' })).toBeInTheDocument();
    expect(screen.getByLabelText(/Roast card preview/)).toBeInTheDocument();
    expect(screen.getByText(/High Severity/)).toBeInTheDocument();
  });

  it('AI-resting fallback uses role=alert', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true, status: 200, json: async () => roastResponse({ source: 'rule-based' }),
    } as Response);
    renderRoaster();
    await user.type(screen.getByLabelText(/Your code/), 'const x = 1;');
    await user.click(screen.getByRole('button', { name: /Roast Me/ }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/AI review was unavailable/);
  });

  it('HTTP 429 shows friendly error in role=alert', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false, status: 429, json: async () => ({ error: 'slow down' }),
    } as Response);
    renderRoaster();
    await user.type(screen.getByLabelText(/Your code/), 'const x = 1;');
    await user.click(screen.getByRole('button', { name: /Roast Me/ }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/Too many requests/);
  });
});

describe('Roaster hostile strings are escaped (rendered as text, never executed)', () => {
  it('model text renders as literal text with no injected elements', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true, status: 200, json: async () => roastResponse(),
    } as Response);
    const { container } = renderRoaster();
    await user.type(screen.getByLabelText(/Your code/), hostile);
    await user.click(screen.getByRole('button', { name: /Roast Me/ }));
    await screen.findByText('Roast Verdict');
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('script')).toBeNull();
    expect(screen.getAllByText(hostile).length).toBeGreaterThan(0);
  });
});

describe('Roaster keyboard flow', () => {
  it('tone radios are keyboard selectable and tabs support arrow keys', async () => {
    const user = userEvent.setup();
    renderRoaster();
    const pirate = screen.getByLabelText(/Pirate/);
    pirate.focus();
    await user.keyboard(' ');
    expect(pirate).toBeChecked();
    const codeTab = screen.getByRole('tab', { name: /Paste Code/ });
    codeTab.focus();
    expect(codeTab).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    const githubTab = screen.getByRole('tab', { name: /GitHub Profile/ });
    expect(githubTab).toHaveFocus();
    expect(githubTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByLabelText(/GitHub Username/)).toBeInTheDocument();
  });

  it('clear button is reachable and activates by keyboard', async () => {
    const user = userEvent.setup();
    renderRoaster();
    const input = screen.getByLabelText(/Your code/);
    await user.type(input, 'abc');
    const clear = screen.getByRole('button', { name: 'Clear' });
    clear.focus();
    await user.keyboard('{Enter}');
    expect(input).toHaveValue('');
  });
});

describe('getFriendlyErrorMessage', () => {
  it('maps 429, 413, 422, timeout, network and Turnstile failures', () => {
    expect(getFriendlyErrorMessage(429)).toMatch(/Too many requests/);
    expect(getFriendlyErrorMessage(413)).toMatch(/too large/i);
    expect(getFriendlyErrorMessage(422)).toMatch(/could not roast/i);
    expect(getFriendlyErrorMessage(undefined, new DOMException('x', 'AbortError'))).toMatch(/timed out/i);
    expect(getFriendlyErrorMessage(undefined, new TypeError('Failed to fetch'))).toMatch(/Network/);
    expect(getFriendlyErrorMessage(undefined, new Error('Turnstile verification failed'))).toMatch(/verification failed/i);
  });
});
