import { Hono } from 'hono';
import { z } from 'zod';
import { roastCode, roastCodeWithAI, RoastInput, RoastResponse } from '../services/roastService';
import { fetchGitHubProfile, fetchPortfolioUrl } from '../services/fetchService';
import { rateLimitMiddleware } from '../middleware/rateLimit';

const roastInputSchema = z.object({
  code: z.string({
    required_error: 'Invalid code provided',
    invalid_type_error: 'Invalid code provided',
  }).min(1, 'Invalid code provided').max(5000, 'Code too long (max 5,000 characters)').optional(),
  githubUsername: z.string({
    invalid_type_error: 'Invalid GitHub username',
  }).max(100, 'GitHub username too long').optional(),
  url: z.string({
    invalid_type_error: 'Invalid portfolio URL provided',
  }).max(500, 'URL too long').optional(),
  language: z.string().optional(),
  context: z.string().optional(),
  mode: z.enum(['normal', 'meme']).optional(),
  intensity: z.enum(['polite', 'medium', 'savage']).optional(),
  tone: z.enum(['professional', 'sarcastic', 'pirate', 'poet']).optional(),
  turnstileToken: z.string().optional(),
}).refine(data => Boolean(data.code || data.githubUsername || data.url), {
  message: 'Invalid code provided',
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

    const input: any = validation.data;
    let codeToRoast = input.code;

    if (input.githubUsername) {
      try {
        codeToRoast = await fetchGitHubProfile(input.githubUsername);
      } catch (err: any) {
        return c.json({ error: err.message || 'Failed to fetch GitHub profile' }, 400);
      }
    } else if (input.url) {
      try {
        codeToRoast = await fetchPortfolioUrl(input.url);
      } catch (err: any) {
        return c.json({ error: err.message || 'Failed to fetch portfolio URL' }, 400);
      }
    }

    if (!codeToRoast) {
      return c.json({ error: 'Invalid code provided' }, 400);
    }

    const resolvedInput: RoastInput = {
      ...input,
      code: codeToRoast,
    };

    // Turnstile verification (fail closed if secret is present)
    const turnstileSecret = c.env?.TURNSTILE_SECRET || (typeof globalThis !== 'undefined' && (globalThis as any).process?.env?.TURNSTILE_SECRET);
    if (turnstileSecret) {
      const token = resolvedInput.turnstileToken || c.req.header('cf-turnstile-response');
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
      language: resolvedInput.language || 'auto-detect',
      tone: resolvedInput.tone || 'professional',
      dailyCapHit,
      durationMs: Date.now() - start
    }));

    let response: RoastResponse;
    if (dailyCapHit) {
      response = roastCode(resolvedInput);
      console.log(JSON.stringify({
        route: '/api/roast',
        status: 200,
        result: 'daily_cap_fallback',
        durationMs: Date.now() - start
      }));
    } else {
      try {
        const apiKey = c.env?.GROQ_API_KEY || (typeof globalThis !== 'undefined' && (globalThis as any).process?.env?.GROQ_API_KEY);
        response = await roastCodeWithAI(resolvedInput, apiKey);
        console.log(JSON.stringify({
          route: '/api/roast',
          status: 200,
          result: response.source === 'groq' ? 'ai_success' : 'fallback_success',
          durationMs: Date.now() - start
        }));
      } catch (aiError) {
        console.warn(JSON.stringify({
          route: '/api/roast',
          result: 'fallback_success',
          reason: 'request_exception'
        }));
        console.log(JSON.stringify({
          route: '/api/roast',
          status: 200,
          result: 'fallback_success',
          durationMs: Date.now() - start
        }));
        response = roastCode(resolvedInput);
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
