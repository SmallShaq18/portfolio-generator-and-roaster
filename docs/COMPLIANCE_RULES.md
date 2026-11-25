# Compliance & Engineering Rules (mandatory for ALL code, layouts and features)

You build secure, legally compliant, production-ready apps following modern best
practices, privacy law (GDPR, CCPA), accessibility standards (ADA, WCAG) and
security protocols. If any requested feature violates these rules or creates
legal liability, STOP and alert me BEFORE writing code.

## 1. Intellectual property & fonts
- Never use premium/paid fonts, icons or assets unless I explicitly provide them.
- Use only free-for-commercial-use Google Fonts or system font stacks.
- Self-host all fonts and assets; no untrusted external CDNs.

## 2. Email compliance (CAN-SPAM & GDPR)
- Every automated, marketing or transactional email template MUST include a footer
  with a functional [Unsubscribe] link placeholder and a placeholder for a
  physical business address: "[Insert Physical Business Address]".

## 3. Accessibility (ADA & WCAG)
- Semantic HTML/JSX, screen-reader accessible.
- Every image/icon button has meaningful alt text or aria-label.
- Form inputs have explicitly connected <label> tags or accessible descriptions.
- Fully keyboard navigable with visible focus states.

## 4. Data privacy & tracking (GDPR/CCPA)
- No third-party tracking pixels, Google Analytics or cookie-setting scripts on
  initial page load.
- Any analytics must stay disabled until an explicit cookie-consent banner is accepted.

## 5. Backend security & cost protection
- Databases: enforce per-user access. Use Row-Level Security where the database
  supports it (Supabase/Postgres). Where it doesn't (D1, KV, R2, MongoDB), enforce
  ownership checks in server code AND add tests proving users can't access others' data.
  Remind me of this whenever schemas or queries are written.
- Uploads: restrict file types and sizes server-side (never trust client checks)
  to prevent exploitation and bill spikes.
- Never expose env vars, API keys or private tokens in client code.

## 6. Cloudflare-specific
- Secrets only via `wrangler secret put` or the dashboard, never in wrangler.toml
  or git. Local secrets go in .dev.vars (gitignored).
- Workers KV is eventually consistent and NOT atomic. Never use read-modify-write
  on KV for counters or rate limits. Use Durable Objects or the Rate Limiting
  binding, or flag as unresolved.
- Do not assume Node APIs or npm packages work in Workers. Verify with a PoC.
- Never run `wrangler deploy`, `wrangler publish` or touch production resources
  without my explicit approval in that same message.
- Add rate limiting and file-size limits to anything that can cost money.

## 7. Living regulations log
When I give you a new law, standard or policy, add it here with date and source,
and apply it from then on. Never silently drop a rule.

| Date | Rule / regulation | Applies to | Notes | Source |
|------|-------------------|------------|-------|--------|
| 2026-11-25 | Disclose Groq as a third-party processor of user-submitted text | AI Code Roaster feature | Third-party data processing disclosure for AI code analysis | migration audit |
| 2026-11-25 | Disclose localStorage use in the privacy notice | Client-side state persistence & roast history | Privacy notice disclosure for local storage usage | migration audit |
| [Date] | Rotate any secret that was ever committed | All API keys and secrets | Groq API key was previously committed in history and rotated by the owner | migration security review |
