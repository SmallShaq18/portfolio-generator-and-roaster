import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import app from '../index';

describe('Production Worker Parity & Integration Tests', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('GET /health returns 200 and status ok', async () => {
    const res = await app.request('/health');
    expect(res.status).toBe(200);
    const json = await res.json() as any;
    expect(json.status).toBe('ok');
    expect(json.timestamp).toBeDefined();
  });

  it('POST /api/roast validates missing or non-string code with 400 and parity message', async () => {
    const res = await app.request('/api/roast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 12345 }),
    });

    expect(res.status).toBe(400);
    const json = await res.json() as any;
    expect(json).toEqual({ error: 'Invalid code provided' });
  });

  it('POST /api/roast validates code exceeding 5,000 chars with 413', async () => {
    const longCode = 'a'.repeat(5001);
    const res = await app.request('/api/roast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: longCode }),
    });

    expect(res.status).toBe(413);
    const json = await res.json() as any;
    expect(json).toEqual({ error: 'Code too long (max 5,000 characters)' });
  });

  it('POST /api/roast successfully returns roast response with mocked Groq AI', async () => {
    const mockAIResponse = {
      summary: 'Parity test summary',
      cringeScore: 3,
      scores: { overall: 8, readability: 8, security: 8 },
      positives: ['Clean structure'],
      issues: [],
      priorities: ['None']
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify(mockAIResponse)
            }
          }
        ]
      })
    });

    const res = await app.request('/api/roast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'const x = 1;' }),
    }, {
      GROQ_API_KEY: 'test-api-key'
    });

    expect(res.status).toBe(200);
    const json = await res.json() as any;
    expect(json.summary).toBe('Parity test summary');
    expect(json.cringeScore).toBe(3);
    expect(json.positives).toEqual(['Clean structure']);
  });
});
