# UI Rewrite Roadmap

## ▶ RESUME HERE (new session — read this first)

- **Branch**: `feature/ui-rewrite` (never commit to `main`). Verify with
  `git branch --show-current` + `git status` (must be clean) before editing.
- **Also read**: `CLAUDE.md` (session protocol + working rules) and
  `docs/COMPLIANCE_RULES.md`. This file is the single source of truth for
  UI phase status/evidence/next action.
- **Current phase**: UI8 simple-direction pilot — landing page (`/`) done in
  the owner's approved style (strict black/white, pure-black dark bg,
  minimal shell nav, no section divider lines). Last commits:
  `c4ffaa6` (B/W spread landing) → `c5bc603` (pure black + minimal nav,
  owner: "nice nice") → `f52f0b6` (divider lines removed) → docs `3510743`.
- **Latest preview (Vercel, NOT production)**:
  https://portfolio-generator-and-roaster-b3nly57dg.vercel.app
  (`vercel inspect`: target=preview, status=Ready; login required —
  Deployment Protection is on).
- **Design direction (owner-approved 2026-12-10)**: pure black & white, thin
  1px borders only where needed, **no** ember/orange, **no** brutal shadows
  or thick boxes, text spread across the page (`max-w-6xl`, left-aligned,
  multi-column sections), generous spacing instead of divider lines,
  dark bg = `#000000`. Full rationale: `docs/DECISIONS.md` (2026-12-10 row).
- **Exact next action**: wait for owner to pick the next page —
  `/roast` or `/generator` — then restyle **only that page** in the same
  approved style, rebuild + test + lint, commit, deploy a Vercel **preview**,
  update this file, and stop for owner confirmation. One page per stage.
  API/business logic stays frozen. Do **not** resume UI7 until the simple
  rollout is done. Production promotion only on explicit owner instruction.
- **Quick commands** (always from `client/`):
  `npm run build` · `npm test` · `npm run lint` ·
  local check: `npx vite preview --port 4173` → http://localhost:4173 ·
  preview deploy (from repo root):
  `npx vercel deploy --yes --project portfolio-generator-and-roaster --non-interactive`
  then `npx vercel inspect <url> --non-interactive` for target/status.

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

- **Status**: Paused — superseded on 2026-12-10 by owner redirect to a simpler
  UI direction (see UI8). UI7 is **not** cancelled, but it must not resume
  until the simple-direction rollout (UI8 onward) is approved page by page.
- **Evidence**: Final UI rewrite verification has not started.
- **Outstanding Tasks**:
  - Run the agreed client build, lint, test, and route/interaction checks.
  - Confirm every existing feature remains available and document any
    unverified deployment-only checks.
- **Exact next action**: Do not start UI7 yet. Wait for owner approval of the
  UI8 landing-page preview, then follow the UI8 next action below.

## UI8: Simple landing page pilot (owner redirect: "too bold and chaotic")

- **Status**: Implemented + tested + deployed to **Vercel preview only**.
  Owner approved revisions 2–3 on 2026-12-10 ("nice nice" → line-removal
  correction applied). Page-level direction (`/` + shell) is
  **owner-confirmed**; production is **not** approved — do not mark
  "deployed" (production) until the owner explicitly instructs it.
  **Session ended 2026-12-10** — resume from "RESUME HERE" at the top of
  this file tomorrow.
- **Revision (2026-12-10, same day)**: owner rejected the first UI8 cut
  (`7a7080c`, narrow centered ember-accent column) as "so ugly... too mushed
  in the middle" and directed: **strict black & white, simple thin borders,
  text spread across the page**. Revised landing committed as `c4ffaa6`:
  pure `bg`/`text`/muted tokens (no ember on this page), 1px hairline
  `border-border` separators, full-width `max-w-6xl` left-aligned sections,
  tools in 2 columns and how-it-works in 3 columns spread across the width.
  Evidence: build passed; tests 53/53; lint clean for `HomePage.tsx`;
  Playwright screenshot 1440px verified (no overflow). New preview:
  https://portfolio-generator-and-roaster-md3mldmqc.vercel.app
  (`vercel inspect`: target=preview, status=Ready). Supersedes the
  `7a7080c` preview below. Owner confirmation still pending.
- **Revision 2 (2026-12-10, same day)**: owner approved the B/W direction
  ("looks better") with corrections: (a) dark background totally pure black;
  (b) minimal nav bar — shadows/boxes on nav items too big. Committed as
  `c5bc603`: dark tokens `--color-bg:#000000` (was `#14110F`), surface
  `#0A0A0A`, text/border `#FAFAFA`, muted `#A3A3A3`; light mode unchanged.
  `Header.tsx`: removed 3px borders, `shadow-brutal*`, ember pill active
  state, mascot; plain text nav (active = underline only), 1px
  `border-b`, `max-w-6xl` to match pages; theme toggle + mobile menu logic
  and aria preserved (menu now thin-bordered `bg-bg`, no shadow).
  `Footer.tsx`: 1px top border, plain underlined privacy link. Evidence:
  build passed; tests 53/53; lint on changed files shows only the
  pre-existing `react-hooks/set-state-in-effect` error in `Header.tsx`
  (logic intentionally untouched). Dark-mode screenshot verified:
  computed `--color-bg` = `#000000`, body `rgb(0,0,0)`, no overflow.
  Preview: https://portfolio-generator-and-roaster-2kgexhgmw.vercel.app
  (target=preview, status=Ready). Supersedes the `md3mldmqc` preview.
  Owner confirmation of this revision still pending.
- **Revision 3 (2026-12-10, same day)**: owner approved revision 2
  ("nice nice") with one correction: too many horizontal lines separating
  landing sections. Committed as `f52f0b6`: removed all section
  bottom-borders and the 5 tool/step top-borders from `HomePage.tsx`
  (8 insertions, 8 deletions); sections are now separated by spacing and
  typography only. Header/footer 1px hairlines kept. Evidence: build
  passed; tests 53/53; full-page dark screenshot verified (no divider
  lines in page body, no overflow). Preview:
  https://portfolio-generator-and-roaster-b3nly57dg.vercel.app
  (target=preview, status=Ready). Supersedes the `2kgexhgmw` preview.
  Owner confirmation of this revision still pending.
- **Owner-approved scope (2026-12-10)**: one page only (`/` landing), minimal
  styling with small brand accents, smaller type and fewer/bolder sections
  removed, Vercel **preview** deploy (not production). API and business
  logic frozen, as for all UI stages.
- **Evidence**:
  - Code: commit `7a7080c` "feat(ui): simplify landing page — calm minimal
    layout" on branch `feature/ui-rewrite`, pushed to origin. Only file
    changed: `client/src/pages/HomePage.tsx`     (62 insertions, 193 deletions; superseded by `c4ffaa6` B/W revision
    above).
    Removed: full-screen hero, mascot/roast illustration, numbered
    "how it works" cards, duplicate CTA sections, page-local footer.
    Kept: both CTAs (`/generator`, `/roast`), `section`/`aria-labelledby`
    structure, focus-visible rings. (First-cut ember accents were removed
    in the `c4ffaa6` revision.)
  - Build (run from `client/`): `npm run build` passed — `✓ built in 7.99s`,
    main JS 249.36 kB, CSS 48.42 kB.
  - Tests (from `client/`): `npm test` — **53/53 passed** (7 files), including
    axe + structural landmark/heading checks on the landing page.
  - Lint (from `client/`): same 4 pre-existing problems as UI6
    (3 errors, 1 warning in `Header.tsx`, `lib/theme.tsx`,
    `PortfolioBuilder.tsx`); none in `HomePage.tsx`.
  - Visual: Playwright screenshot at 1440px verified locally — calm single
    column, no horizontal overflow (`overflowX: false`).
  - Preview deploy: `https://portfolio-generator-and-roaster-19gb9h2zs.vercel.app`
    — `vercel inspect` reported `target: preview`, `status: Ready`.
    Vercel Deployment Protection is enabled: unauthenticated fetches redirect
    to Vercel login, so served HTML was **not** verified anonymously
    (mark that check unverified, not passed).
- **Outstanding Tasks**:
  - ~~Owner review of the preview — BLOCKING~~ **Done for `/` + shell**
    (revisions 2–3 approved above). Still waiting on the owner to choose the
    next page (`/roast` vs `/generator`) — that choice is the gate for the
    next stage, per the "RESUME HERE" block.
  - ~~Decide whether to calm the shared shell~~ — **done in revision 2
    above** (`c5bc603`): `Header.tsx`/`Footer.tsx` are now minimal B/W with
    1px borders and no shadows. Remaining shell note: `--color-shadow` /
    `shadow-brutal*` tokens still exist for other components (builder,
    roaster, cards) — they are calmed only when those pages are rolled out.
  - Only after landing approval: simplify remaining pages one at a time
    (`/roast`, `/generator`, privacy, 404), one stage per commit, repeating
    build/lint/test evidence each time.
  - Production promotion (merge/push to production) only on explicit owner
    instruction in that message — never to `main` without it.
- **Exact next action for a new session**: see "RESUME HERE" at the top of
  this file. In short: verify branch/clean tree, summarize UI8 status, wait
  for the owner to pick `/roast` or `/generator`, then restyle only that
  page (preview-only, evidence + docs updated, stop for confirmation).
- **Deploy gotchas (learned 2026-12-10, verified)**:
  - Always run client commands from `client/` (`cd client; npm run build`).
    Running `npm run build` at repo root uses the root `tsconfig.json`,
    fails with JSX/TS errors, and emits stray `.js` files across the tree —
    if that happens, delete the untracked `.js`/`tsbuildinfo` artifacts.
  - Vercel project `portfolio-generator-and-roaster` (linked in
    `client/.vercel/project.json`) has Root Directory `client`, so deploy
    from the **repo root**:
    `npx vercel deploy --yes --project portfolio-generator-and-roaster --non-interactive`
    (no `--prod`). Running from inside `client/` fails with
    "specified Root Directory client does not exist". CLI 68.x has no
    `--preview` flag; a deploy without `--prod` is a preview.
  - `vercel inspect <url>` prints `target`/`status` — use it as deploy
    evidence; `vercel curl <url>` is needed to verify content behind
    Deployment Protection.
