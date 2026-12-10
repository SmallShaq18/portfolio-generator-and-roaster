# UI Rewrite Roadmap

## Scope and rules

The roast expansion is complete. This phase covers the client UI rewrite and
finishing touches only. API behavior and business logic are frozen unless a
separate, explicitly approved task is created.

- No behavior changes to the API or business logic during UI work.
- Keep every existing feature working after each stage.
- Use system fonts or self-hosted free fonts only.
- Follow [`docs/COMPLIANCE_RULES.md`](./COMPLIANCE_RULES.md).
- Complete one stage per commit.
- Show real build, lint, and test output for every stage; do not claim
  validation without command evidence.

## UI0: Design brief and design system

- **Status**: Completed
- **Evidence**: UI0_DESIGN_BRIEF.md committed with design system decisions, color tokens, typography, controls, focus states, keyboard navigation, responsive breakpoints, and compliance requirements
- **Outstanding Tasks**: None — design brief approved and committed
- **Exact next action**: UI1 completed in commit ddfabf5 (layout shell, base components, theme)

## UI1: Layout shell, navigation, routing, mascot

- **Status**: Completed
- **Evidence**: Commit ddfabf5 "feat(ui): layout shell, base components, theme" — AppShell/Header/Footer/SkipLink, base ui/ components (Button, Input, Card, Tabs, Mascot, etc.), lib/theme provider, design tokens, self-hosted OFL fonts, favicon/mascot assets, vitest/testing-library dev-deps, plus shell/ui tests. Note: this work was implemented in a prior session but sat uncommitted in the worktree while UI2/UI3 commits already depended on it; committed retroactively on 2026-12-10 to make HEAD build from a clean checkout.
- **Outstanding Tasks**: None — UI1 completed
- **Exact next action**: UI2 completed in commit ec4792a

## UI2: Roaster page (input, tone, results, card)

- **Status**: Completed
- **Evidence**: Commit ec4792a "feat(ui): roaster page" implements the roaster page redesign with input modes (code/GitHub/URL), tone selection, loading/error states, structured results with scores/fixes/summary, roast card with cringe score and positives, accessible input mode selector tabs, and 23/23 passing tests covering all security and functionality aspects
- **Outstanding Tasks**: None — UI2 completed with full roast flow integration
- **Exact next action**: UI3 already completed

## UI3: Light reskin of the portfolio builder (tokens and base components only)

- **Status**: Completed
- **Evidence**: Commit 668b9c8 "feat(ui): reskin portfolio builder" restyled BioForm, ProjectsForm, SkillsForm, SocialsForm, FormWrapper, and live Builder fields with new tokens/base components (Field/Input/Textarea/Button/Badge). Builder labels gained htmlFor/id connections; skill remove gained aria-label; export keeps disabled state + gains aria-busy. 41 passed tests including label/aria/focus + handler-preservation. Build passed; lint same 4 pre-existing problems, none in UI3 files. UI3 completed with tokens applied, no behavior changes.
- **Outstanding Tasks**: None — UI3 completed with light reskin of portfolio builder
- **Exact next action**: UI4 already completed

## UI4: Secondary pages (landing, privacy, 404, error states)

- **Status**: Completed
- **Evidence**: Landing (HomePage) restyled on design tokens with two CTAs and CSS/SVG roast illustration (no stock imagery, no invented claims); PrivacyNotice restyled keeping Groq/Turnstile/localStorage disclosures; real 404 page (`NotFound.tsx`) with home/CTAs; `ErrorBoundary` with friendly fallback, retry/reload and clear-data recovery, wired around the app plus catch-all route in App.tsx. Client build passed; 45/45 tests passed (4 new UI4 tests); lint shows the same 4 pre-existing problems, none in UI4 files.
- **Outstanding Tasks**: None — UI4 completed
- **Exact next action**: Begin UI5 — Accessibility, responsiveness, performance

## UI5: Accessibility, responsiveness, performance

- **Status**: Completed
- **Evidence**: vitest-axe suite clean on all pages (landing, privacy, 404, roast, builder, all 3 preview templates); fixed button-name (preview theme switch), nested-interactive (Builder roast link), duplicate landmark (landing footer -> div), duplicate banner (builder header -> div). Structural tests: single main/banner/contentinfo per route, heading order without skips, focus moves to `<main>` after route change (`ScrollToTop`, reduced-motion aware), roast results focus already handled in Roaster. Token contrast computed from CSS vars: all text pairs pass WCAG AA in dark and light (min success-text on soft 6.37:1). Playwright screenshots at 320/375/768/1024/1440 for all 5 routes in docs/design/screenshots/ — no horizontal overflow anywhere. Perf: builder and roaster (incl. roast-card code) lazy-loaded; main JS 307.30 kB -> 252.75 kB (gzip 92.31 -> 79.62), builder chunk 32.57 kB, roaster chunk 20.37 kB on demand. Removed dead components (TemplateTabs, ThemeToggle, Dialog, Toast, Select, generateReadme util) and unused react-router-dom dependency (imports aligned to react-router). Tests 53/53 passed; build passed; lint shows the same 4 pre-existing problems, none in UI5 files.
- **Outstanding Tasks**: None — UI5 completed
- **Exact next action**: UI6 completed (see below)

## UI6: Finishing touches

- **Status**: Completed
- **Evidence**: index.html metadata (title, description, canonical, Open Graph + Twitter cards, theme-color, favicon set, web manifest); SVG icons + 1200x630 OG image authored from SVG (no licensed assets) and visually verified. Security headers in client/vercel.json (Vercel host): CSP allowing self, https://*.workers.dev + localhost:8787 connect, and Turnstile origins https://challenges.cloudflare.com for script/frame/connect per official Cloudflare CSP docs (fetched 2026-12-10); X-Content-Type-Options, Referrer-Policy, Permissions-Policy, HSTS, frame-ancestors 'none'. CSP requires style-src 'unsafe-inline' due to dynamic React inline styles in templates — reported. robots.txt + sitemap.xml added. README.md written (architecture, env table names-only, setup, tests, deploy, compliance, known limitations incl. approximate KV counter and rate-limiter behavior). GitHub Actions CI (.github/workflows/ci.yml): client lint/build/test + worker typecheck/test, npm ci, no deploy, no secrets. Validation: client build passed (all assets in dist), client tests 53/53, worker typecheck clean + 23/23 tests; lint shows same 4 pre-existing problems. Placeholders inventoried for owner: [Operator name], [Contact email], production domain (example origin in index.html/robots/sitemap), production Turnstile sitekey + api.js loader (widget div exists but script never loaded — pre-existing gap), exact Worker origin to tighten CSP wildcard.
- **Outstanding Tasks**: None — UI6 completed
- **Exact next action**: Begin UI7 — Final verification

## UI7: Final verification

- **Status**: Pending
- **Evidence**: Final UI rewrite verification has not started.
- **Outstanding Tasks**:
  - Run the agreed client build, lint, test, and route/interaction checks.
  - Confirm every existing feature remains available and document any
    unverified deployment-only checks.
- **Exact next action**: Run final verification after UI6 is committed.
