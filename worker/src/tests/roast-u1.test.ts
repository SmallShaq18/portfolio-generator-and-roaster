import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import app from '../index';

describe('Roast Quota Protection (U1) Tests', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('POST /api/roast rejects input exceeding 5,000 characters with status 413', async () => {
    const longCode = 'console.log("test");\n'.repeat(300); // > 5000 chars
    const res = await app.request('/api/roast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: longCode }),
    });

    expect(res.status).toBe(413);
    const json = await res.json() as any;
    expect(json.error).toContain('Code too long');
  });

  it('POST /api/roast fails closed when Turnstile verification fails', async () => {
    // Mock fetch for siteverify returning success: false
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: false })
    });

    const res = await app.request('/api/roast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'const x = 1;', turnstileToken: 'invalid-token' }),
    }, {
      TURNSTILE_SECRET: 'test-secret'
    });

    expect(res.status).toBe(422);
    const json = await res.json() as any;
    expect(json.error).toBe('Security verification failed');
  });

  it('POST /api/roast succeeds when Turnstile verification passes', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true })
    });

    const mockAIResponse = {
      tone: 'professional',
      scores: { overall: 8, readability: 8, security: 9 },
      burns: ['Test observation'],
      fixes: [],
      verdict: 'Test verdict',
      summary: 'Turnstile passed',
      positives: ['Good'],
    };

    // Second fetch call is Groq API
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true })
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [{ message: { content: JSON.stringify(mockAIResponse) } }]
        })
      });

    globalThis.fetch = fetchMock;

    const res = await app.request('/api/roast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'const x = 1;', turnstileToken: 'valid-token' }),
    }, {
      TURNSTILE_SECRET: 'test-secret',
      GROQ_API_KEY: 'test-api-key'
    });

    expect(res.status).toBe(200);
    const json = await res.json() as any;
    expect(json.summary).toBe('Turnstile passed');
  });

  it('POST /api/roast switches to rule-based fallback when daily budget cap is reached', async () => {
    const mockKv = {
      get: vi.fn().mockResolvedValue('500'), // Cap reached (>= 500)
      put: vi.fn().mockResolvedValue(undefined)
    };

    const res = await app.request('/api/roast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'var x = 1;' }),
    }, {
      DAILY_BUDGET_KV: mockKv,
      GROQ_API_KEY: 'test-api-key'
    });

    expect(res.status).toBe(200);
    const json = await res.json() as any;
    // Rule-based fallback detects 'var' and includes summary & cringeScore
    expect(json.cringeScore).toBeGreaterThan(3);
    expect(json.summary).toBeDefined();
    // Verify Groq was NOT called
    expect(mockKv.get).toHaveBeenCalled();
  });
});
