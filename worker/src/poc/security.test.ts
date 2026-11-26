import { describe, it, expect, vi } from 'vitest';
import app from '../index';

describe('Security & Middleware PoC (CORS, Rate Limit, Body Size Guard)', () => {
  it('allows exact match origin in ALLOWED_ORIGINS', async () => {
    const res = await app.request('/health', {
      headers: {
        'Origin': 'https://myportfolio.com',
      },
    }, {
      ALLOWED_ORIGINS: 'https://myportfolio.com, https://another.com',
    });

    expect(res.status).toBe(200);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://myportfolio.com');
    expect(res.headers.get('Vary')).toBe('Origin');
  });

  it('allows Vercel preview regex pattern origin', async () => {
    const res = await app.request('/health', {
      headers: {
        'Origin': 'https://portfolio-roaster-abc123-smallshaq18s-projects.vercel.app',
      },
    });

    expect(res.status).toBe(200);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://portfolio-roaster-abc123-smallshaq18s-projects.vercel.app');
  });

  it('rejects disallowed origin with 403', async () => {
    const res = await app.request('/health', {
      headers: {
        'Origin': 'https://evil-site.com',
      },
    }, {
      ALLOWED_ORIGINS: 'https://myportfolio.com',
    });

    expect(res.status).toBe(403);
    const json = await res.json();
    expect(json).toEqual({ error: 'Origin not allowed by CORS' });
  });

  it('handles OPTIONS preflight requests correctly', async () => {
    const res = await app.request('/health', {
      method: 'OPTIONS',
      headers: {
        'Origin': 'https://myportfolio.com',
      },
    }, {
      ALLOWED_ORIGINS: 'https://myportfolio.com',
    });

    expect(res.status).toBe(204);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://myportfolio.com');
    expect(res.headers.get('Access-Control-Allow-Methods')).toBe('GET, POST, OPTIONS');
    expect(res.headers.get('Access-Control-Allow-Headers')).toBe('Content-Type, Authorization');
  });

  it('returns 413 Payload Too Large when Content-Length exceeds limit', async () => {
    const res = await app.request('/poc/roast', {
      method: 'POST',
      headers: {
        'Content-Length': String(15 * 1024 * 1024), // 15MB
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ code: 'const x = 1;' }),
    });

    expect(res.status).toBe(413);
    const json = await res.json();
    expect(json).toEqual({ error: 'Payload too large' });
  });

  it('returns 429 Too Many Requests with Retry-After when rate limit is exceeded', async () => {
    const mockRateLimiter = {
      limit: vi.fn().mockResolvedValue({ success: false }),
    };

    const res = await app.request('/poc/roast', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'CF-Connecting-IP': '1.2.3.4',
      },
      body: JSON.stringify({ code: 'const x = 1;' }),
    }, {
      RATE_LIMITER: mockRateLimiter,
    });

    expect(res.status).toBe(429);
    expect(res.headers.get('Retry-After')).toBe('60');
    const json = await res.json();
    expect(json).toEqual({ error: 'Rate limit exceeded' });
    expect(mockRateLimiter.limit).toHaveBeenCalledWith({ key: '1.2.3.4' });
  });
});
