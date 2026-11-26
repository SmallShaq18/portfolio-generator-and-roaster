import { Hono } from 'hono';
import { z } from 'zod';
import { generateZipBytes } from '../services/zipService';
import { rateLimitMiddleware } from '../middleware/rateLimit';

const exportInputSchema = z.object({
  data: z.any({ required_error: 'Missing required fields: data, template, theme' }),
  template: z.enum(['minimal', 'modern', 'creative'], { errorMap: () => ({ message: 'Invalid template' }) }),
  theme: z.enum(['light', 'dark'], { errorMap: () => ({ message: 'Invalid theme' }) }),
});

export const exportRouter = new Hono<{ Bindings: { EXPORT_RATE_LIMITER?: any; RATE_LIMITER?: any } }>();

exportRouter.post('/', rateLimitMiddleware('export'), async (c) => {
  const start = Date.now();
  try {
    let body: any;
    try {
      body = await c.req.json();
    } catch {
      return c.json({ error: 'Missing required fields: data, template, theme' }, 400);
    }

    if (!body || !body.data || !body.template || !body.theme) {
      return c.json({ error: 'Missing required fields: data, template, theme' }, 400);
    }

    const validation = exportInputSchema.safeParse(body);
    if (!validation.success) {
      const errMessage = validation.error.errors[0]?.message || 'Invalid request';
      return c.json({ error: errMessage }, 400);
    }

    const { data, template, theme } = validation.data;

    console.log(JSON.stringify({
      route: '/api/export',
      template,
      theme,
      durationMs: Date.now() - start
    }));

    const zipBytes = await generateZipBytes(data, template, theme);

    return new Response(zipBytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename=portfolio-${template}.zip`,
      },
    });
  } catch (error: any) {
    console.error(JSON.stringify({
      route: '/api/export',
      error: error.message || 'Failed to generate export',
      durationMs: Date.now() - start
    }));
    return c.json({ error: 'Failed to generate export' }, 500);
  }
});
