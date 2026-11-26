import { Hono } from 'hono';
import { z } from 'zod';
import { roastCode, roastCodeWithAI, RoastInput } from '../services/roastService';
import { rateLimitMiddleware } from '../middleware/rateLimit';

const roastInputSchema = z.object({
  code: z.string({ required_error: 'Invalid code provided', invalid_type_error: 'Invalid code provided' })
    .min(1, 'Invalid code provided')
    .max(50000, 'Code too long (max 50,000 characters)'),
  language: z.string().optional(),
  context: z.string().optional(),
  mode: z.enum(['normal', 'meme']).optional(),
  intensity: z.enum(['polite', 'medium', 'savage']).optional(),
});

export const roastRouter = new Hono<{ Bindings: { GROQ_API_KEY?: string; ROAST_RATE_LIMITER?: any; RATE_LIMITER?: any } }>();

roastRouter.post('/', rateLimitMiddleware('roast'), async (c) => {
  const start = Date.now();
  try {
    let body: any;
    try {
      body = await c.req.json();
    } catch {
      return c.json({ error: 'Invalid code provided' }, 400);
    }

    const validation = roastInputSchema.safeParse(body);
    if (!validation.success) {
      const msg = validation.error.errors[0]?.message || 'Invalid code provided';
      return c.json({ error: msg }, 400);
    }

    const input: RoastInput = validation.data;

    console.log(JSON.stringify({
      route: '/api/roast',
      action: 'roast_attempt',
      language: input.language || 'auto-detect',
      mode: input.mode || 'normal',
      intensity: input.intensity || 'medium',
      hasContext: !!input.context,
      durationMs: Date.now() - start
    }));

    let response;
    try {
      const apiKey = c.env?.GROQ_API_KEY || (typeof globalThis !== 'undefined' && (globalThis as any).process?.env?.GROQ_API_KEY);
      response = await roastCodeWithAI(input, apiKey);
      console.log(JSON.stringify({
        route: '/api/roast',
        status: 200,
        result: 'ai_success',
        durationMs: Date.now() - start
      }));
    } catch (aiError) {
      console.log(JSON.stringify({
        route: '/api/roast',
        status: 200,
        result: 'fallback_success',
        durationMs: Date.now() - start
      }));
      response = roastCode(input);
    }

    return c.json(response);
  } catch (error: any) {
    console.error(JSON.stringify({
      route: '/api/roast',
      error: error.message || 'Failed to roast code',
      durationMs: Date.now() - start
    }));
    return c.json({ error: 'Failed to roast code' }, 500);
  }
});
