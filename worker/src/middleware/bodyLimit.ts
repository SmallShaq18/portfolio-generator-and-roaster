import { Context, Next } from 'hono';

const MAX_BODY_SIZE = 10 * 1024 * 1024; // 10MB

export function bodyLimitMiddleware() {
  return async (c: Context, next: Next) => {
    const contentLength = parseInt(c.req.header('content-length') || '0', 10);
    if (contentLength > MAX_BODY_SIZE) {
      return c.json({ error: 'Payload too large' }, 413);
    }
    return next();
  };
}
