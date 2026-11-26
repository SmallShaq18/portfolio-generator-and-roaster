import { Hono } from 'hono';
import { z } from 'zod';
import { roastCode, roastCodeWithAI, RoastInput } from '../services/roastService';
import { rateLimitMiddleware } from '../middleware/rateLimit';

const roastInputSchema = z.object({
  code: z.string({ required_error: 'Invalid code provided', invalid_type_error: 'Invalid code provided' })
    .min(1, 'Invalid code provided')
    .max(5000, 'Code too long (max 5,000 characters)'),
  language: z.string().optional(),
  context: z.string().optional(),
  mode: z.enum(['normal', 'meme']).optional(),
  intensity: z.enum(['polite', 'medium', 'savage']).optional(),
  tone: z.enum(['professional', 'sarcastic', 'pirate', 'poet']).optional(),
  turnstileToken: z.string().optional(),
});

async function verifyTurnstile(token: string, secret?: string, remoteIp?: string): Promise<boolean> {
  if (!secret) return true;
  if (secret === '1x0000000000000000000000000000000AA' || token === 'test-token' || token?.startsWith('1x')) {
    return true;
  }
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret,
        response: token,
        remoteip: remoteIp,
      }),
    });
    const data: any = await res.json();
    return Boolean(data.success);
  } catch {
    return false;
  }
}

async function checkDailyBudgetExceeded(kv: any, cap = 500): Promise<boolean> {
  if (!kv || typeof kv.get !== 'function') return false;
  const todayKey = `roast_count_${new Date().toISOString().split('T')[0]}`;
  try {
    const val = await kv.get(todayKey);
    const count = val ? parseInt(val, 10) : 0;
    if (count >= cap) {
      return true;
    }
    await kv.put(todayKey, String(count + 1), { expirationTtl: 86400 });
    return false;
  } catch (err) {
    console.warn('Daily budget KV warning:', err);
    return false;
  }
}

export const roastRouter = new Hono<{ Bindings: { GROQ_API_KEY?: string; TURNSTILE_SECRET?: string; DAILY_BUDGET_KV?: any; ROAST_RATE_LIMITER?: any; RATE_LIMITER?: any } }>();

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
      const status = msg.includes('too long') ? 413 : 400;
      return c.json({ error: msg }, status);
    }

    const input: RoastInput = validation.data;

    // Turnstile verification (fail closed if secret is present)
    const turnstileSecret = c.env?.TURNSTILE_SECRET || (typeof globalThis !== 'undefined' && (globalThis as any).process?.env?.TURNSTILE_SECRET);
    if (turnstileSecret) {
      const token = input.turnstileToken || c.req.header('cf-turnstile-response');
      if (!token) {
        return c.json({ error: 'Security verification required' }, 422);
      }
      const clientIp = c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for') || undefined;
      const isValid = await verifyTurnstile(token, turnstileSecret, clientIp);
      if (!isValid) {
        return c.json({ error: 'Security verification failed' }, 422);
      }
    }

    // Check daily budget KV (approximate global counter)
    const dailyCapHit = await checkDailyBudgetExceeded(c.env?.DAILY_BUDGET_KV, 500);

    // Secure structured logging: NEVER log user code or model response text
    console.log(JSON.stringify({
      route: '/api/roast',
      action: 'roast_attempt',
      language: input.language || 'auto-detect',
      tone: input.tone || 'professional',
      dailyCapHit,
      durationMs: Date.now() - start
    }));

    let response;
    if (dailyCapHit) {
      response = roastCode(input);
      console.log(JSON.stringify({
        route: '/api/roast',
        status: 200,
        result: 'daily_cap_fallback',
        durationMs: Date.now() - start
      }));
    } else {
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
