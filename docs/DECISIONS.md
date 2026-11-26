# Architectural Decisions

| Date | Decision | Reason | Alternatives | Status |
|------|----------|--------|--------------|--------|
| 2026-11-25 | API -> Worker (Hono) in a new `worker/` folder; Express in `server/` stays untouched until final verification; frontend stays on Vercel | Cost efficiency, edge computing, serverless scalability, zero disruption to existing Render/Express backend during migration | Full monolith on Cloudflare Workers / Pages, stay on Render & Vercel | Proposed, unconfirmed (Unverified) |
| 2026-11-25 | New dependencies pre-approved for PoCs: `hono`, `wrangler`, `@cloudflare/workers-types`, `vitest`; `zod` is approved only after PoC passes | Enable local Workers testing and validation while restricting unverified production dependencies | Install all dependencies upfront | Proposed, unconfirmed (Unverified) |
| 2026-11-25 | **Groq AI Roast Fallback Strategy**: Ported Groq API call to worker using `fetch` with AbortController (15s timeout) and graceful fallback to rule-based `roastCode` on errors (429, 500, timeout, malformed JSON, missing API key). Removed unused `groq` npm package from server. | Ensures high availability and resilience against rate limits or API downtime without crashing the Worker or exposing unhandled exceptions. | Rely solely on external AI API without fallback | Implemented & Tested (PoC C complete) |
