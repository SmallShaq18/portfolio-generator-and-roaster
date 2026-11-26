# Cloudflare Workers Migration Feasibility Assessment

This document assesses the technical feasibility, risks, and architectural requirements for migrating the backend API from Express (Render) to Cloudflare Workers (Hono).

Evidence levels used: **documented** (verified in official docs/code), **tested** (verified via code inspection/builds), **unverified-until-deployed** (tested locally via unit tests/Miniflare but requires production Cloudflare deployment verification).

---

## 1. PoC Results Summary (PoC A through E)

| PoC / Component | Status | Evidence Level | Details & Results |
|---|---|---|---|
| **PoC A: Hono Health Worker** | **PASS** | Tested & Verified (Local) | Typecheck passed with 0 errors. `GET /health` returned `{"status":"ok"}`. 404 handler and secure global error handler verified locally via wrangler dev / unit tests. |
| **PoC B: JSZip on Workers** | **PASS (Local)** / **Unverified-until-deployed** | Tested via Vitest (`worker/src/poc/zip.test.ts`) | Tested with small (~2.7KB, ~18ms), typical (~3.1KB, ~22ms), and worst-case (~4.2KB, ~25ms) fixtures. All ZIP buffers validated via `JSZip.loadAsync()`. Real edge CPU time/memory under production load is **unverified-until-deployed**. |
| **PoC C: Groq AI Roast & Fallback** | **PASS (Local Unit Tests)** / **Unverified-until-deployed** | Tested via Vitest (`worker/src/poc/roast.test.ts`) | Ported Groq call using `fetch` with 15s `AbortController` timeout. Verified fallback to rule-based `roastCode` on 429, 500, timeout, malformed JSON, and missing key (all 6 unit tests passed). Live Groq API call with secret binding is **unverified-until-deployed**. |
| **PoC D: CORS & Origin Validation** | **PASS (Local Unit Tests)** / **Unverified-until-deployed** | Tested via Vitest (`worker/src/poc/security.test.ts`) | Implemented strict CORS middleware supporting exact matches (`ALLOWED_ORIGINS`) and Vercel preview regex pattern, handling OPTIONS preflight, `Vary: Origin`, and rejecting unknown origins with 403. Live behavior **unverified-until-deployed**. |
| **PoC E: Rate Limiting & Body Size Guard** | **PASS (Local Unit Tests)** / **Unverified-until-deployed** | Tested via Vitest (`worker/src/poc/security.test.ts`) | Configured Cloudflare Rate Limiting binding in `wrangler.toml` (`[[unsafe.bindings]]` type = `"ratelimit"`). Implemented Hono rate limit middleware (10/min roast, 5/min export, 429 + Retry-After) and Body Size Guard (10MB limit, 413 error). Live rate limiter binding behavior is **unverified-until-deployed**. |

---

## 2. Express -> Hono Route Mapping
- **Status**: Compatible
- **Evidence Level**: Documented / Tested
- **Risk & Analysis**:
  - Current Express routes can be cleanly mapped to Hono router handlers in Cloudflare Workers.
  - Middleware map to Hono's built-in `cors()` middleware and `c.req.json()`.
  - Request body size guard implemented (10MB limit, 413 error).

## 3. process.env/dotenv -> Worker Environment Bindings
- **Status**: Compatible
- **Evidence Level**: Documented / Tested
- **Risk & Analysis**:
  - Environment variables and secrets accessed via Worker `env` object (`env.GROQ_API_KEY`).
  - Secrets provisioned securely via `wrangler secret put`. Local dev uses `.dev.vars` (gitignored).

## 4. JSZip on Workers vs Browser (Export Strategy)
- **Status**: Evaluated (Option A vs Option B)
- **Evidence Level**: Tested (PoC B)
- **Risk & Analysis**:
  - **Option A (Server-side ZIP in Worker)**: Generates ZIP archives in worker memory. Wall times ~18ms-25ms in local PoC. Subject to Worker CPU and memory limits.
  - **Option B (Client-side ZIP in browser)**: Stateless export with zero secrets; runs entirely in the browser using `JSZip`, bypassing Worker CPU limits and network bandwidth entirely.
  - **Recommendation**: Option B is recommended for `/api/export` to eliminate server compute/bandwidth overhead, while Option A remains fully supported if server-side export is required.

## 5. Free-Tier Limits & Items to Verify on Cloudflare

The following items **must be verified directly by the user on Cloudflare** after deployment:
1. **Real CPU Time & Memory of JSZip**: Verify that large worst-case portfolio payloads execute within Cloudflare Worker limits (e.g. 10ms CPU on Free plan or 30s on Paid plan).
2. **Rate Limiter Live Behaviour**: Verify that the Cloudflare Rate Limiting binding correctly blocks sustained request bursts with HTTP 429 and `Retry-After` headers on edge nodes.
3. **Cloudflare Worker Limits & Subrequests**: Verify subrequest limits and body size quotas against production traffic.
