import { Hono } from 'hono';
import { generateZipResponse } from './poc/zip';

const app = new Hono();

// Health check endpoint
app.get('/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// PoC endpoint for ZIP generation (local only)
app.post('/poc/zip', async (c) => {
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
