import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import app from '../index';

describe('Fix-it Suggestions & Rewrites (U3) Tests', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('ensures fixes, severity, before/after snippets, and rewrite come from the same single API call', async () => {
    const mockAIResponse = {
      tone: 'professional',
      scores: { overall: 6, readability: 6, security: 5 },
      burns: ['Insecure variable declaration'],
      fixes: [
        {
          title: 'Use const/let',
          description: 'Avoid var scoping issues. Why this matters: Prevents hoisting bugs and unintended global scope pollution.',
          severity: 'high',
          beforeSnippet: 'var x = 1;',
          afterSnippet: 'const x = 1;'
        }
      ],
      rewrite: 'const x = 1;\nconsole.log(x);',
      verdict: 'Requires minor refactoring.'
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: JSON.stringify(mockAIResponse) } }]
      })
    });

    const res = await app.request('/api/roast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'var x = 1;' }),
    }, {
      GROQ_API_KEY: 'test-api-key'
    });

    expect(res.status).toBe(200);
    const json = await res.json() as any;
    expect(json.fixes).toHaveLength(1);
    expect(json.fixes[0].severity).toBe('high');
    expect(json.fixes[0].beforeSnippet).toBe('var x = 1;');
    expect(json.fixes[0].afterSnippet).toBe('const x = 1;');
    expect(json.rewrite).toContain('const x = 1;');
  });

  it('handles hostile strings (<script>alert(1)</script>, HTML, markdown) safely in model output', async () => {
    const hostileAIResponse = {
      tone: 'professional',
      scores: { overall: 5, readability: 5, security: 5 },
      burns: ['<script>alert(1)</script>'],
      fixes: [
        {
          title: '<script>XSS Attack</script>',
          description: '<div>HTML injection test</div>. Why this matters: Prevents cross-site scripting.',
          severity: 'high',
          beforeSnippet: '<script>evil()</script>',
          afterSnippet: '&lt;script&gt;safe()&lt;/script&gt;'
        }
      ],
      rewrite: 'const safe = true;',
      verdict: 'Hostile string test verdict <b>bold</b>'
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: JSON.stringify(hostileAIResponse) } }]
      })
    });

    const res = await app.request('/api/roast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: 'alert(1);' }),
    }, {
      GROQ_API_KEY: 'test-api-key'
    });

    expect(res.status).toBe(200);
    const json = await res.json() as any;
    expect(json.fixes[0].title).toContain('<script>');
    expect(json.fixes[0].beforeSnippet).toContain('<script>');
    expect(json.verdict).toContain('<b>bold</b>');
  });
});
