import { Context, Next } from 'hono';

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
