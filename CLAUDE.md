# Portfolio Roaster — Cloudflare Migration

## Project
- What it is: web app that generates portfolio ZIP exports and AI "roasts" of portfolios
- Current stack: React 19 + Vite + React Router 7 + Tailwind 3 (client, on Vercel);
  Node + Express 4 + TypeScript via tsx (server, on Render); no database, no auth
- Target stack: Express API -> Cloudflare Worker (Hono). Frontend stays on Vercel
  unless I decide otherwise. [Assumption: confirm in docs/DECISIONS.md]
- Working branch: cloudflare-migration (NEVER commit to main)
- Worktree: portfolio-roaster-cloudflare (parent folder is on main; don't edit it)

## Mandatory rules
@docs/COMPLIANCE_RULES.md

## Session start protocol
At the start of EVERY session, before anything else:
1. Read this file, docs/ROADMAP.md and docs/DECISIONS.md.
2. Run `git branch --show-current` and `git status`. If the branch is not
   cloudflare-migration, STOP and tell me.
3. Summarize: current phase, last completed task, next action. Then wait.

## Session end protocol
When I say "wrap up" or a session is ending:
1. Update docs/ROADMAP.md (status, evidence, next action).
2. Log decisions in docs/DECISIONS.md.
3. Make a small commit with a clear message.

## Architecture facts (from audit, update as they change)
- Routes: POST /api/export (server/src/routes/export.ts, JSZip),
  POST /api/roast (server/src/routes/roast.ts -> services/roastService.ts, Groq via
  https://api.groq.com/openai/v1/chat/completions, regex fallback), GET /health
- Express entry: server/src/server.ts. Body limit 10mb. cors() allows all origins.
- Env vars: PORT (server), GROQ_API_KEY (server, secret), VITE_API_URL (client)
- Client persists AppState and roast_history in localStorage
- No tests exist yet. No .env.example yet.
- Mixed JS/TS: don't convert files unless asked.

## Known risks (see docs/CLOUDFLARE_ASSESSMENT.md)
- JSZip CPU time / memory on Workers (needs PoC with a realistic payload)
- /api/roast has no rate limiting and CORS is open: cost-exposure risk
- Express must be replaced (Hono); process.env -> Worker env bindings
- Node Buffer -> Uint8Array in the ZIP response
- Unverified: whether the `groq` package is actually used or only fetch

## Working rules
- Inspect the real code before assuming. Don't trust old docs or summaries.
- One phase/sub-stage at a time. Stop after each and wait for approval.
- No new dependencies, deploys, Cloudflare resources or secrets changes without approval.
- Keep the Express server working on this branch until the Worker is verified.
- Never mark anything complete without evidence. States are distinct:
  documented -> implemented -> integrated -> tested -> deployed.
- Never claim tests passed unless you ran them and show the output.
- No absolute claims ("zero vulnerabilities", "100% coverage") without evidence.
- Small, reversible commits. Don't rewrite unrelated code.
- Mark unknowns "unverified". Don't present assumptions as facts.
- If a task conflicts with the compliance rules, stop and warn me first.

## Commands
- Client: `cd client && npm install | npm run dev | npm run build | npm run lint`
- Server (current Express): `cd server && npm install | npm run dev | npm run build | npm start`
- Worker (future): `npx wrangler dev` (NEVER `wrangler deploy` without approval)

## Where things live
- docs/ROADMAP.md: single source of truth for phase status and next action
- docs/DECISIONS.md: decisions and reasons
- docs/COMPLIANCE_RULES.md: mandatory rules + regulations log
- docs/CLOUDFLARE_ASSESSMENT.md: feasibility, risks, PoC results
- troubleshooting.md: existing troubleshooting guide
