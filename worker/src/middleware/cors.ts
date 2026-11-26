import { Context, Next } from 'hono';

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
