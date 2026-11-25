# Architectural Decisions

| Date | Decision | Reason | Alternatives | Status |
|------|----------|--------|--------------|--------|
| 2026-11-25 | API -> Worker (Hono) in a new `worker/` folder; Express in `server/` stays untouched until final verification; frontend stays on Vercel | Cost efficiency, edge computing, serverless scalability, zero disruption to existing Render/Express backend during migration | Full monolith on Cloudflare Workers / Pages, stay on Render & Vercel | Proposed, unconfirmed (Unverified) |
| 2026-11-25 | New dependencies pre-approved for PoCs: `hono`, `wrangler`, `@cloudflare/workers-types`, `vitest`; `zod` is approved only after PoC passes | Enable local Workers testing and validation while restricting unverified production dependencies | Install all dependencies upfront | Proposed, unconfirmed (Unverified) |
