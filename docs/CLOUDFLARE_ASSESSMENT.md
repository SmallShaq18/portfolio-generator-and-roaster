# Cloudflare Workers Migration Feasibility Assessment

This document assesses the technical feasibility, risks, and architectural requirements for migrating the backend API from Express (Render) to Cloudflare Workers (Hono).

Evidence levels used: **documented** (verified in official docs/code), **tested** (verified via code inspection/builds), **assumed** (architectural expectation requiring validation).

---

## 1. Express -> Hono Route Mapping
- **Status**: Compatible
- **Evidence Level**: Documented / Tested
- **Risk & Analysis**:
  - Current Express routes (`server/src/server.ts`, `server/src/routes/export.ts`, `server/src/routes/roast.ts`) can be cleanly mapped to Hono router handlers in Cloudflare Workers.
  - Middleware (`cors`, json parsing) map to Hono's built-in `cors()` middleware and `c.req.json()`.
  - Request body size limit (currently 10MB in Express) must be handled within Workers request body parsing limits (Workers body size limit is 100MB for custom domains / 50MB standard, well within 10MB).

## 2. process.env/dotenv -> Worker Environment Bindings
- **Status**: Needs change
- **Evidence Level**: Documented
- **Risk & Analysis**:
  - Node `process.env` and `dotenv` do not exist at runtime in Cloudflare Workers.
  - Environment variables and secrets must be accessed via the Worker `env` object passed to fetch handlers (`env.GROQ_API_KEY`).
  - Secrets must be provisioned securely via `wrangler secret put GROQ_API_KEY`, never committed in `wrangler.toml` or git. Local development uses `.dev.vars`.

## 3. JSZip on Workers (Memory & CPU Limits)
- **Status**: Unknown - needs PoC
- **Evidence Level**: Assumed
- **Risk & Analysis**:
  - `jszip` generates ZIP archives in memory.
  - Workers Free plan has strict CPU time limits (10ms CPU time per request) and memory limits (128 MB). Paid plan offers higher CPU limits (up to 30s wall-clock with CPU bursts).
  - Heaviest realistic export: Zipping a full multi-file React/Vite project structure with portfolio data, templates, and README.
  - *What must be measured*: CPU execution time and peak memory consumption when generating a ZIP archive under Workers runtime using realistic portfolio JSON payloads. Node `Buffer` usage must be replaced with Web standard `Uint8Array` / `ArrayBuffer`.

## 4. Groq API Call (Fetch, Timeouts & Fallbacks)
- **Status**: Compatible
- **Evidence Level**: Tested (Code inspection)
- **Risk & Analysis**:
  - The backend uses native `fetch` to call `https://api.groq.com/openai/v1/chat/completions`, which is fully native and compatible with Cloudflare Workers.
  - Subrequest limit (50 per request) is respected (1 subrequest per roast).
  - Timeout handling: Workers fetch requires explicit `AbortController` timeouts since LLM calls can take several seconds. Rule-based fallback (`roastCode`) will execute locally if Groq fails.

## 5. CORS Configuration
- **Status**: Needs change
- **Evidence Level**: Documented
- **Risk & Analysis**:
  - Current Express backend uses `app.use(cors())`, allowing all origins.
  - For production security, CORS in the Cloudflare Worker must be restricted to Vercel production and preview origins.
  - *Allowed Origins list*: 
    - Production frontend domain (e.g., `https://portfolio-generator.vercel.app` or custom domain)
    - Vercel preview deployment wildcard patterns (`https://*-<team>.vercel.app` or specific preview URLs).

## 6. Rate Limiting for `/api/roast` & `/api/export`
- **Status**: Unresolved (Needs PoC)
- **Evidence Level**: Documented
- **Risk & Analysis**:
  - Preventing cost spikes (Groq LLM billing and CPU usage on ZIP generation).
  - *Chosen approach*: Use Cloudflare Workers **Rate Limiting binding** or **Durable Objects**.
  - **CRITICAL RULE**: Do **NOT** use Workers KV read-modify-write for rate limiting due to eventual consistency and race conditions.
  - Marked as **unresolved** until validated in a PoC.

## 7. Request Validation
- **Status**: Needs change
- **Evidence Level**: Assumed
- **Risk & Analysis**:
  - Currently, request validation is manual (`if (!data || !template ...)`, `if (!code || typeof code !== 'string')`).
  - *Proposed approach*: Introduce **Zod** for robust schema validation on incoming request bodies for `/api/export` and `/api/roast`.
  - *Dependency note*: Adding Zod constitutes a new dependency and requires explicit user approval before installation.

## 8. Observability & Logging
- **Status**: Compatible
- **Evidence Level**: Documented
- **Risk & Analysis**:
  - Cloudflare Workers logs stream to Cloudflare dashboard / Logpush.
  - **Privacy Rule**: Never log user-submitted portfolio content, code snippets, or API keys (`GROQ_API_KEY`). Log only status codes, request timing, anonymized error types, and response sizes.

## 9. Free-Tier Limits & Cost Ceilings
- **Status**: Unverified
- **Evidence Level**: Assumed (Subject to Cloudflare plan updates)
- **Risk & Analysis**:
  - Cloudflare Workers Free tier: 100,000 requests/day, 10ms CPU time limit per request.
  - Paid Workers plan ($5/mo): 10 million requests included, 30s CPU time limit, allowing heavier CPU-bound tasks like `jszip`.
  - Any memory/pricing assumptions from memory are **unverified** and must be verified against current Cloudflare pricing documentation prior to production deployment.

## 10. Rollback Strategy
- **Status**: Compatible
- **Evidence Level**: Documented
- **Risk & Analysis**:
  - Maintain the Render backend deployment fully operational and live during Cloudflare migration and testing.
  - If issues arise, rollback is instantaneous by updating `VITE_API_URL` on the frontend (Vercel environment variables) back to the Render backend URL.

---

## Unresolved Risks & PoC Checklist

| # | Risk / Feature | PoC Objective | Pass/Fail Criteria |
|---|----------------|---------------|--------------------|
| 1 | **JSZip CPU & Memory** | Test ZIP generation with realistic payload on Workers runtime. | **Pass**: Completes within Worker CPU/memory limits without throwing OOM or CPU timeout errors.<br>**Fail**: Exceeds CPU limit or throws memory error. |
| 2 | **Groq API & Fetch Timeout** | Test LLM fetch request from Worker with AbortController timeout and error fallback. | **Pass**: Successfully receives JSON response from Groq within timeout or cleanly triggers rule-based fallback.<br>**Fail**: Unhandled fetch rejection or hanging request. |
| 3 | **Rate Limiting Binding** | Configure Cloudflare Rate Limiting binding and test threshold blocking on `/api/roast`. | **Pass**: Correctly throttles requests exceeding limit with HTTP 429.<br>**Fail**: Fails to track request rate or race conditions occur. |
| 4 | **CORS & Origin Validation** | Test preflight (`OPTIONS`) and POST requests from Vercel preview/production origins. | **Pass**: Returns correct CORS headers (`Access-Control-Allow-Origin`) for allowed origins only.<br>**Fail**: CORS errors or overly permissive wildcard in production. |
