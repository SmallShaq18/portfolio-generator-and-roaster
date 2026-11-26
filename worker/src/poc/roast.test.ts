import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { roastCodeWithAI } from './roast';

describe('Roast PoC (Groq + Fallback)', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('falls back to rule-based roast when API key is missing', async () => {
    const result = await roastCodeWithAI({ code: 'var x = 1;' }, '');
    expect(result.cringeScore).toBeGreaterThan(3);
    expect(result.issues.some(i => i.id === 'var-usage')).toBe(true);
  });

  it('succeeds and parses valid JSON from Groq API', async () => {
    const mockAIResponse = {
      summary: 'AI reviewed summary',
      cringeScore: 2,
      positives: ['Clean code'],
      issues: [],
      priorities: ['Keep going']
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

    const result = await roastCodeWithAI({ code: 'const x = 1;' }, 'test-key');
    expect(result.summary).toBe('AI reviewed summary');
    expect(result.cringeScore).toBe(2);
    expect(result.positives).toEqual(['Clean code']);
  });

  it('falls back to rule-based roast on 429 Too Many Requests', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      statusText: 'Too Many Requests'
    });

    const result = await roastCodeWithAI({ code: 'var x = 1;' }, 'test-key');
    expect(result.issues.some(i => i.id === 'var-usage')).toBe(true);
  });

  it('falls back to rule-based roast on 500 Internal Server Error', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error'
    });

    const result = await roastCodeWithAI({ code: 'var x = 1;' }, 'test-key');
    expect(result.issues.some(i => i.id === 'var-usage')).toBe(true);
  });

  it('falls back to rule-based roast on request timeout / abort', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new DOMException('The operation was aborted', 'AbortError'));

    const result = await roastCodeWithAI({ code: 'var x = 1;' }, 'test-key');
    expect(result.issues.some(i => i.id === 'var-usage')).toBe(true);
  });

  it('falls back to rule-based roast on malformed JSON response', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: 'Not valid JSON content'
            }
          }
        ]
      })
    });

    const result = await roastCodeWithAI({ code: 'var x = 1;' }, 'test-key');
    expect(result.issues.some(i => i.id === 'var-usage')).toBe(true);
  });
});
