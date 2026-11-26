# Portfolio Roaster — Roast Expansion

## Project
- What it is: web app that generates portfolio ZIP exports and AI "roasts" of portfolios
- Current stack: React 19 + Vite + React Router 7 + Tailwind 3 (client, on Vercel);
  Cloudflare Worker (Hono) backend (`worker/`).
- Working branch: feature/roast-expansion (NEVER commit to main)
- Worktree: portfolio-roaster-cloudflare (parent folder is on main; don't edit it)

## Mandatory rules
@docs/COMPLIANCE_RULES.md

### Roast Expansion Specific Rules
1. **Design Note Requirement**: Every feature needs a short design note covering data collected, third parties, abuse risk, and Groq quota/token impact BEFORE implementation.
2. **Cost Protection**: Free Groq tier only; never add paid services.
3. **API Efficiency**: One Groq call per roast unless explicitly approved otherwise.
4. **Compliance**: All new UI must follow `docs/COMPLIANCE_RULES.md` (accessibility, privacy, etc.).

## Session start protocol
At the start of EVERY session, before anything else:
1. Read this file, docs/UPGRADE_ROADMAP.md and docs/DECISIONS.md.
2. Run `git branch --show-current` and `git status`. If the branch is not
   feature/roast-expansion, STOP and tell me.
3. Summarize: current phase, last completed task, next action. Then wait.

## Session end protocol
When I say "wrap up" or a session is ending:
1. Update docs/UPGRADE_ROADMAP.md (status, evidence, next action).
2. Log decisions in docs/DECISIONS.md.
3. Make a small commit with a clear message.

## Architecture facts
- Routes: POST /api/export (JSZip), POST /api/roast (Groq via https://api.groq.com/openai/v1/chat/completions, regex fallback), GET /health
- Worker entry: worker/src/index.ts. Body limit 10mb. CORS restricted to allowed origins and Vercel previews. Rate limiting binding enabled.
- Env vars: GROQ_API_KEY (worker secret), ALLOWED_ORIGINS (worker env), VITE_API_URL (client)
- Client persists AppState and roast_history in localStorage

## Working rules
- Inspect the real code before assuming. Don't trust old docs or summaries.
- One phase/sub-stage at a time. Stop after each and wait for approval.
- No new dependencies, deploys, Cloudflare resources or secrets changes without approval.
- Never mark anything complete without evidence. States are distinct:
  documented -> implemented -> integrated -> tested -> deployed.
- Never claim tests passed unless you ran them and show the output.
- No absolute claims ("zero vulnerabilities", "100% coverage") without evidence.
- Small, reversible commits. Don't rewrite unrelated code.
- Mark unknowns "unverified". Don't present assumptions as facts.
- If a task conflicts with the compliance rules, stop and warn me first.

## Commands
- Client: `cd client && npm install | npm run dev | npm run build | npm run lint`
- Worker: `cd worker && npm install | npm run dev | npm run typecheck | npm test`

## Where things live
- docs/UPGRADE_ROADMAP.md: single source of truth for roast expansion phase status and next action
- docs/ROADMAP.md: migration roadmap archive
- docs/DECISIONS.md: decisions and reasons
- docs/COMPLIANCE_RULES.md: mandatory rules + regulations log
- docs/CLOUDFLARE_ASSESSMENT.md: feasibility, risks, results
