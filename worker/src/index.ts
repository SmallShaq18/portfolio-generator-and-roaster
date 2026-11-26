import { Hono } from 'hono';
import { generateZipResponse } from './poc/zip';
import { roastCodeWithAI, RoastInput } from './poc/roast';
import { corsMiddleware, bodySizeGuardMiddleware, rateLimitMiddleware } from './middleware';

interface Bindings {
  GROQ_API_KEY?: string;
  ALLOWED_ORIGINS?: string;
  RATE_LIMITER?: any;
  ROAST_RATE_LIMITER?: any;
  EXPORT_RATE_LIMITER?: any;
}

const app = new Hono<{ Bindings: Bindings }>();

// Global guards / middleware
app.use('*', corsMiddleware());
app.use('*', bodySizeGuardMiddleware());

// Health check endpoint
app.get('/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// PoC endpoint for ZIP generation (export: 5/min limit)
app.post('/poc/zip', rateLimitMiddleware('export'), async (c) => {
  try {
    const body = await c.req.json<{ data: any; template: string; theme: string }>();
    if (!body || !body.data || !body.template || !body.theme) {
      return c.json({ error: 'Missing required fields: data, template, theme' }, 400);
    }
    const response = await generateZipResponse(body.data, body.template, body.theme);
    return response;
  } catch (err: any) {
    return c.json({ error: err.message || 'Failed to generate ZIP' }, 500);
  }
});

// PoC endpoint for AI roast (roast: 10/min limit)
app.post('/poc/roast', rateLimitMiddleware('roast'), async (c) => {
  try {
    const body = await c.req.json<RoastInput>();
    if (!body || !body.code) {
      return c.json({ error: 'Missing required field: code' }, 400);
    }
    const apiKey = c.env?.GROQ_API_KEY || (typeof globalThis !== 'undefined' && (globalThis as any).process?.env?.GROQ_API_KEY);
    const result = await roastCodeWithAI(body, apiKey);
    return c.json(result);
  } catch (err: any) {
    return c.json({ error: err.message || 'Failed to generate roast' }, 500);
  }
});

// 404 handler
app.notFound((c) => {
  return c.json({ error: 'Not found' }, 404);
});

// Global error handler (never leaks stack traces)
app.onError((err, c) => {
  console.error('Worker error:', err);
  return c.json({ error: 'Internal server error' }, 500);
});

export default app;
