import { Context, Next } from 'hono';

const MAX_BODY_SIZE = 10 * 1024 * 1024; // 10MB

// TODO: fill in your Vercel preview regex here, e.g. /^https:\/\/portfolio-roaster-[a-z0-9-]+\.vercel\.app$/
const VERCEL_PREVIEW_REGEX = /^https:\/\/portfolio-roaster(-[a-z0-9]+)?-smallshaq18s-projects\.vercel\.app$/;

export function corsMiddleware() {
  return async (c: Context, next: Next) => {
    const origin = c.req.header('origin');
    const allowedOriginsEnv = c.env?.ALLOWED_ORIGINS || (typeof globalThis !== 'undefined' && (globalThis as any).process?.env?.ALLOWED_ORIGINS) || '';
    const allowedList = allowedOriginsEnv.split(',').map((o: string) => o.trim()).filter(Boolean);

    if (!origin) {
      return next();
    }

    const isAllowed = allowedList.includes(origin) || VERCEL_PREVIEW_REGEX.test(origin);

    if (!isAllowed) {
      return c.json({ error: 'Origin not allowed by CORS' }, 403);
    }

    c.header('Access-Control-Allow-Origin', origin);
    c.header('Vary', 'Origin');

    if (c.req.method === 'OPTIONS') {
      c.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      c.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      c.header('Access-Control-Max-Age', '86400');
      return c.body(null, 204);
    }

    return next();
  };
}

export function bodySizeGuardMiddleware() {
  return async (c: Context, next: Next) => {
    const contentLength = parseInt(c.req.header('content-length') || '0', 10);
    if (contentLength > MAX_BODY_SIZE) {
      return c.json({ error: 'Payload too large' }, 413);
    }
    return next();
  };
}

export function rateLimitMiddleware(routeType: 'roast' | 'export') {
  return async (c: Context, next: Next) => {
    const clientIp = c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for') || '127.0.0.1';
    const limiter = routeType === 'export'
      ? (c.env?.EXPORT_RATE_LIMITER || c.env?.RATE_LIMITER)
      : (c.env?.ROAST_RATE_LIMITER || c.env?.RATE_LIMITER);

    if (limiter && typeof limiter.limit === 'function') {
      try {
        const outcome = await limiter.limit({ key: clientIp });
        if (!outcome.success) {
          c.header('Retry-After', '60');
          return c.json({ error: 'Rate limit exceeded' }, 429);
        }
      } catch (err) {
        console.warn('Rate limiter binding error:', err);
      }
    }

    return next();
  };
}
