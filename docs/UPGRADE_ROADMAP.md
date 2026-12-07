# Roast Expansion Roadmap

## U0: Design Note and Quota Plan
- **Status**: Complete
- **Evidence**: Created `docs/design-notes/ROAST_EXPANSION.md` covering request/response analysis, Groq free-tier limits verification table, proposed JSON schema with max lengths and Zod validation, backward compatibility, prompt-injection mitigations, and privacy disclosures.
- **Outstanding Tasks**: None.
- **Exact next action**: Proceed to U1 (Quota Protection).

## U1: Quota Protection (Turnstile, Tighter Limits, Budget Counter, Input Caps)
- **Status**: Complete
- **Evidence**:
  - Implemented Cloudflare Turnstile verification server-side (`siteverify`) with fail-closed behavior, and client-side widget integration in `Roaster.tsx`.
  - Added Zod max input length enforcement (5,000 characters) returning status 413.
  - Implemented approximate daily request budget counter via Workers KV (`DAILY_BUDGET_KV`) switching to rule-based fallback when cap is reached.
  - Updated rate limit bindings in `wrangler.toml` (5 req/min).
  - Added comprehensive Vitest tests (`worker/src/tests/roast-u1.test.ts`).
  - Updated Privacy Notice with Cloudflare Turnstile disclosure.
- **Outstanding Tasks**: None.
- **Exact next action**: Proceed to U2 (Structured Roast Output + Tone Selector).

## U2: Structured Roast Output + Tone Selector
- **Status**: Complete
- **Evidence**:
  - Implemented structured roast schema with Zod validation in Worker (`worker/src/services/roastService.ts`), supporting tones (`professional`, `sarcastic`, `pirate`, `poet`), scores, burns, fixes, and verdict.
  - Added secure error recovery (single safe parse repair and rule-based fallback).
  - Secured backend against prompt injection by strictly delimiting user code and instructing the model to treat input as data.
  - Added accessible tone selector radio group and structured results UI with textual score evaluations in `client/src/components/Roaster.tsx`.
  - Added comprehensive Vitest tests (`worker/src/tests/roast-u2.test.ts`) covering tone prompt injection, malformed JSON, schema mismatch, 429 errors, and prompt-injection defense.
- **Outstanding Tasks**: None.
- **Exact next action**: Proceed to U3 (Fix-it Suggestions Inside the Same Call + Results UI).

## U3: Fix-it Suggestions Inside the Same Call + Results UI
- **Status**: Complete
- **Evidence**:
  - Extended Zod schema and Groq system prompt in Worker (`worker/src/services/roastService.ts`) to return prioritized fixes with severity (`low`, `medium`, `high`), before/after snippets, and a full rewritten code snippet within the single API call.
  - Implemented results UI in `client/src/components/Roaster.tsx` with severity badges, before/after code snippet comparison, copy buttons with screen-reader `aria-live` announcements, and collapsible "why this matters" explanations.
  - Ensured all rendered model text is safely escaped (no `dangerouslySetInnerHTML`).
  - Added comprehensive Vitest tests (`worker/src/tests/roast-u3.test.ts`) covering single-call fix delivery and hostile string escaping (`<script>`, HTML, markdown).
- **Outstanding Tasks**: None.
- **Exact next action**: Proceed to U4 (Roast Card as PNG Client-side).

## U4: Roast Card as PNG (Client-side)
- **Status**: Complete
- **Evidence**:
  - Implemented client-side shareable PNG roast card generator using HTML5 Canvas API (`canvas.toDataURL`) with zero external npm dependencies.
  - Added "Download Image" button with explicit `aria-label="Download shareable PNG roast card"`.
  - Added warning notice next to the download button warning users that the card contains an AI burn derived from their input before sharing.
  - Documented architectural decision in `docs/DECISIONS.md`.
- **Outstanding Tasks**: None.
- **Exact next action**: Proceed to U5 (Tests, Accessibility Pass, Docs).

## U5: Tests, Accessibility Pass, Docs
- **Status**: Complete
- **Evidence**:
  - Conducted keyboard-only accessibility review of roast flow (added focus ref to results heading on load, `role="alert"` error region, explicit `<label htmlFor>`, focus rings).
  - Updated Privacy Notice (`client/src/pages/PrivacyNotice.tsx`) with Turnstile, tone/structured data processing, and roast card generation disclosures.
  - Produced `docs/VERIFICATION_REPORT.md` with state per feature and command build/test outputs.
  - Listed unverified post-deployment items (live Turnstile, real Groq limits, edge 429s).
- **Outstanding Tasks**: None.
- **Exact next action**: Proceed to U6 (Optional: Streaming, GitHub Profile Roast, URL Roast) or deployment.

## U6: Optional: Streaming, GitHub Profile Roast, URL Roast
- **Status**: Complete
- **Evidence**:
  - Created `docs/design-notes/ROAST_EXPANSION_U6.md` covering GitHub Profile Roast, URL Roast (with robust SSRF protection blocking private IPs, localhosts, internal domains, `.corp`, `.lan`, `.home`), and Streaming (SSE) architecture.
  - Implemented backend GitHub profile and URL fetch services (`worker/src/services/fetchService.ts`) and integrated them into `worker/src/routes/roast.ts`.
  - Added comprehensive Vitest tests (`worker/src/tests/roast-u6.test.ts`) covering SSRF protection, URL protocol checks, and username validation.
  - Updated React client (`client/src/components/Roaster.tsx`) with accessible input mode selector tabs ("Paste Code", "GitHub Profile", "Website URL") and dedicated inputs.
  - Verified successful test run (23/23 tests passing) and client build.
  - Successfully deployed worker to Cloudflare Workers and pushed updates to Vercel/GitHub.
- **Outstanding Tasks**: None.
- **Exact next action**: Session complete. Ready for continuation in the next session.
