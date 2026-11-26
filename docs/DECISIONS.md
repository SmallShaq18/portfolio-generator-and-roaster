# Architectural Decisions

| Date | Decision | Reason | Alternatives | Status |
|------|----------|--------|--------------|--------|
| 2026-11-25 | API -> Worker (Hono) in a new `worker/` folder; Express in `server/` stays untouched until final verification; frontend stays on Vercel | Cost efficiency, edge computing, serverless scalability, zero disruption to existing Render/Express backend during migration | Full monolith on Cloudflare Workers / Pages, stay on Render & Vercel | Proposed, unconfirmed (Unverified) |
| 2026-11-25 | New dependencies pre-approved for PoCs: `hono`, `wrangler`, `@cloudflare/workers-types`, `vitest`; `zod` is approved only after PoC passes | Enable local Workers testing and validation while restricting unverified production dependencies | Install all dependencies upfront | Proposed, unconfirmed (Unverified) |
| 2026-11-25 | **Groq AI Roast Fallback Strategy**: Ported Groq API call to worker using `fetch` with AbortController (15s timeout) and graceful fallback to rule-based `roastCode` on errors (429, 500, timeout, malformed JSON, missing API key). Removed unused `groq` npm package from server. | Ensures high availability and resilience against rate limits or API downtime without crashing the Worker or exposing unhandled exceptions. | Rely solely on external AI API without fallback | Implemented & Tested (PoC C complete) |
| 2026-11-25 | **CORS, Rate Limiting & Security Guards**: Configured Cloudflare Rate Limiting binding in `wrangler.toml` and Hono middleware (keyed by `CF-Connecting-IP`, 10/min roast, 5/min export, 429 + Retry-After). Implemented strict CORS middleware (`ALLOWED_ORIGINS` + Vercel preview regex, rejecting unknown origins with 403, OPTIONS preflight, `Vary: Origin`) and Body Size Guard (10MB limit, 413 error). | Protects backend against cost exposure, abuse, DDoS, and unauthorized cross-origin requests while maintaining robust Vercel preview support. | Open CORS (`*`) and no rate limits | Implemented & Tested (PoC D & E complete; live binding behaviour unverified until deployed) |
| 2026-11-25 | **Recommended Path for `/api/export` (Option B: Client-side ZIP generation)**: Recommended shifting ZIP export generation to the browser using `JSZip` client-side instead of server-side in the Worker (Option A). | Stateless export with zero secrets, zero network bandwidth for template bundling, and zero risk of hitting Cloudflare Worker CPU/memory limits. | Option A (Server-side ZIP in Worker) | Recommended, awaiting user approval (`approved: option A` or `approved: option B`) |

---

## Items User Must Verify on Cloudflare
The following items cannot be fully verified locally and **must be verified by the user on Cloudflare** post-deployment:
1. **Real CPU Time of JSZip (if Option A is selected)**: Measure actual edge CPU execution time for worst-case payload generation against Cloudflare plan limits (10ms Free / 30s Paid).
2. **Rate Limiter Live Behaviour**: Verify that the Cloudflare Rate Limiting binding correctly enforces rate limits and returns HTTP 429 with `Retry-After` headers on the live Cloudflare edge network.
3. **Cloudflare Worker Limits & Subrequests**: Verify subrequest limits and request/response body size ceilings under live production conditions.
