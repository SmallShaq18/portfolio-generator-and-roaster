# Portfolio Roaster

Generate a portfolio website you own (as a downloadable ZIP), then get your code honestly roasted.

Two tools in one app:

- **Portfolio Generator** (`/generator`) — fill in your bio, skills, projects and socials, preview live in three templates (Minimal / Modern / Creative) with light/dark themes, and export a ready-to-deploy React site as a ZIP.
- **AI Code Roaster** (`/roast`) — paste code in any language, choose a tone (professional, sarcastic, pirate, poet), and get structured feedback: scores, specific issues, prioritised fixes with before/after snippets, a suggested rewrite, and a cringe score. Inputs can also be a GitHub username or a URL. Roasts fall back to a rule-based engine when needed.

## Screenshots

Captured at five widths (320 / 375 / 768 / 1024 / 1440) for every route — see [`docs/design/screenshots/`](docs/design/screenshots/). Examples:

| Route | 375px | 1440px |
|---|---|---|
| Home | ![Home at 375px](docs/design/screenshots/home-375.png) | ![Home at 1440px](docs/design/screenshots/home-1440.png) |
| Roaster | ![Roaster at 375px](docs/design/screenshots/roast-375.png) | ![Roaster at 1440px](docs/design/screenshots/roast-1440.png) |
| Generator | ![Generator at 375px](docs/design/screenshots/generator-375.png) | ![Generator at 1440px](docs/design/screenshots/generator-1440.png) |

Regenerate with: start `npm run preview` in `client/`, then `node docs/design/screenshots.mjs http://localhost:4173` from `client/`.

## Architecture

```
┌────────────────────────────┐        ┌──────────────────────────────────┐
│ Client — React 19 + Vite   │  HTTPS │ Cloudflare Worker (Hono)         │
│ React Router 7, Tailwind 3 │ ─────▶ │ worker/src/index.ts              │
│ Hosted on Vercel           │        │  POST /api/export  (JSZip)       │
│                            │        │  POST /api/roast   (Groq API)    │
│ - Portfolio Generator UI   │        │  GET  /health                    │
│ - Code Roaster UI          │        └───────┬──────────────────────────┘
│ - localStorage persistence │                │ server-side only
└────────────────────────────┘        ┌───────▼──────────────────────────┐
                                      │ Groq (OpenAI-compatible chat API)│
                                      │ Cloudflare Turnstile (bot guard) │
                                      │ Rate Limiting binding + KV cap  │
                                      └──────────────────────────────────┘
```

- **Client** (`client/`): SPA on Vercel. All portfolio state and roast history live in browser `localStorage` — nothing is stored server-side. The roaster and builder routes are lazy-loaded chunks.
- **Worker** (`worker/`): single Hono app. `/api/export` builds the ZIP server-side with JSZip. `/api/roast` sends submitted text to Groq for a structured review, with a deterministic rule-based fallback when Groq is unavailable, quota-limited, or the daily budget cap is hit. Never submit secrets or API keys to the roaster.
- **Groq** is a third-party processor of roaster submissions (see [Privacy Notice](client/src/pages/PrivacyNotice.tsx) and `docs/COMPLIANCE_RULES.md`).
- **Turnstile** protects the roast endpoint from automated abuse.

## Environment variables (names only)

| Name | Where | Purpose |
|---|---|---|
| `VITE_API_URL` | Client (build-time) | Base URL of the Worker API. Defaults to `http://localhost:8787`. |
| `GROQ_API_KEY` | Worker secret only | Groq API key. Set with `wrangler secret put`; never commit it. |
| `TURNSTILE_SECRET` | Worker secret only | Server-side Turnstile token validation. |
| `ALLOWED_ORIGINS` | Worker env | Comma-separated browser origins allowed by CORS (plus Vercel preview origins). |

Bindings (declared in `worker/wrangler.toml`): `RATE_LIMITER` (rate limiting), optional `DAILY_BUDGET_KV` (daily roast cap counter).

## Local setup

Requirements: Node.js 18+.

```bash
# Client
cd client
npm install
npm run dev            # http://localhost:5173

# Worker (separate terminal)
cd worker
npm install
cp .dev.vars.example .dev.vars   # if present; otherwise create .dev.vars:
#   GROQ_API_KEY=...
#   TURNSTILE_SECRET=...
npm run dev            # http://localhost:8787
```

Point the client at a non-default Worker with `VITE_API_URL` in `client/.env.local`.

## Tests and checks

```bash
# Client
cd client
npm run lint           # ESLint
npm run build          # typecheck (tsc -b) + production build
npm test               # Vitest (unit, axe accessibility, structural a11y)

# Worker
cd worker
npm run typecheck
npm test
```

CI (`.github/workflows/ci.yml`) runs install, lint, typecheck, test and build for both packages on every push/PR — no deploy step, no secrets.

## Deploy

1. **Worker**: `cd worker && npx wrangler secret put GROQ_API_KEY` (and `TURNSTILE_SECRET`), set `ALLOWED_ORIGINS` to the production client origin, then `npx wrangler deploy`. *(Deploys require explicit owner approval — secrets are never set via `wrangler.toml` or git.)*
2. **Client**: deploy `client/` to Vercel with build command `npm run build`, output `dist`, and env var `VITE_API_URL` set to the Worker URL. Security headers (CSP included) are configured in `client/vercel.json`.

## Compliance notes

- See [`docs/COMPLIANCE_RULES.md`](docs/COMPLIANCE_RULES.md) — mandatory rules for accessibility (WCAG), privacy (GDPR/CCPA), fonts/assets (self-hosted, free/OFL only), and Cloudflare cost protection.
- No third-party tracking on initial load; analytics, if ever added, must wait for cookie consent.
- The privacy notice discloses Groq as a processor, Turnstile use, and `localStorage` persistence, with a "Clear saved data" control.
- Accessibility is regression-tested with `vitest-axe` on every page; all design-token colour pairs pass WCAG AA contrast in both light and dark themes.

## Known limitations

- **Daily budget counter is approximate.** The 500-roasts/day cap uses a Workers KV read-modify-write counter. KV is eventually consistent and not atomic, so concurrent requests can under-count; the cap is a cost guardrail, not an exact quota.
- **Rate limiting is per-binding and IP-keyed.** The `RATE_LIMITER` binding enforces per-IP limits per route; behaviour matches Cloudflare's limiter semantics (edge-local windows), so limits are approximate across regions.
- **Groq fallback quality varies.** When Groq is unavailable or the daily cap is hit, roasts come from a rule-based engine — structurally useful, less nuanced.
- **Client state is browser-local.** Clearing site data (or the in-app "Clear saved data") removes portfolio state and roast history permanently.
- **Preview themes are the exported themes.** The three template styles are approximations of a real deploy; exported code is plain React + Tailwind you own and can edit.
