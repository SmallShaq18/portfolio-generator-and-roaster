# Architectural Decisions

| Date | Decision | Reason | Alternatives | Status |
|------|----------|--------|--------------|--------|
| 2026-11-25 | API -> Worker (Hono) in a new `worker/` folder; Express in `server/` stays untouched until final verification; frontend stays on Vercel | Cost efficiency, edge computing, serverless scalability, zero disruption to existing Render/Express backend during migration | Full monolith on Cloudflare Workers / Pages, stay on Render & Vercel | Proposed, unconfirmed (Unverified) |
| 2026-11-25 | New dependencies pre-approved for PoCs: `hono`, `wrangler`, `@cloudflare/workers-types`, `vitest`; `zod` is approved only after PoC passes | Enable local Workers testing and validation while restricting unverified production dependencies | Install all dependencies upfront | Proposed, unconfirmed (Unverified) |
| 2026-11-25 | **Groq AI Roast Fallback Strategy**: Ported Groq API call to worker using `fetch` with AbortController (15s timeout) and graceful fallback to rule-based `roastCode` on errors (429, 500, timeout, malformed JSON, missing API key). Removed unused `groq` npm package from server. | Ensures high availability and resilience against rate limits or API downtime without crashing the Worker or exposing unhandled exceptions. | Rely solely on external AI API without fallback | Implemented & Tested (PoC C complete) |
| 2026-11-25 | **CORS, Rate Limiting & Security Guards**: Configured Cloudflare Rate Limiting binding in `wrangler.toml` and Hono middleware (keyed by `CF-Connecting-IP`, 10/min roast, 5/min export, 429 + Retry-After). Implemented strict CORS middleware (`ALLOWED_ORIGINS` + Vercel preview regex, rejecting unknown origins with 403, OPTIONS preflight, `Vary: Origin`) and Body Size Guard (10MB limit, 413 error). | Protects backend against cost exposure, abuse, DDoS, and unauthorized cross-origin requests while maintaining robust Vercel preview support. | Open CORS (`*`) and no rate limits | Implemented & Tested (PoC D & E complete; live binding behaviour unverified until deployed) |
| 2026-11-25 | **Recommended Path for `/api/export` (Option B: Client-side ZIP generation)**: Recommended shifting ZIP export generation to the browser using `JSZip` client-side instead of server-side in the Worker (Option A). | Stateless export with zero secrets, zero network bandwidth for template bundling, and zero risk of hitting Cloudflare Worker CPU/memory limits. | Option A (Server-side ZIP in Worker) | Recommended, awaiting user approval (`approved: option A` or `approved: option B`) |

## Frontend Configuration & Environment Switching (`VITE_API_URL`)
- **Centralized API module**: `client/src/utils/api.ts` centralizes `API_URL` reading `import.meta.env.VITE_API_URL`.
- **Error States**: Friendly accessible error handling (`role="alert"`) for 429 (Rate Limit), 413 (Payload Too Large), timeouts, and network connection failures.
- **Switching & Rollback**:
  - To switch frontend to the Cloudflare Worker backend: set `VITE_API_URL` in Vercel to your Cloudflare Worker URL.
  - To rollback to the Render backend: set `VITE_API_URL` back to your Render backend URL.
  - Production environment variable values remain unchanged until explicit switch approval.
