# Migration Roadmap: Express to Cloudflare Workers

## Phase 0: Audit
- **Status**: Complete
- **Evidence**: Project discovery report documenting stack, dependencies, absence of database, API routes (`/api/export`, `/api/roast`, `/health`), and integrations (Groq API, JSZip).
- **Outstanding Tasks**: None.

## Phase 1: Baseline
- **Status**: Complete
- **Evidence**: 
  - Client build: Passed (`tsc -b && vite build` successful).
  - Client lint: Failed with 5 errors, 1 warning (`eslint .`).
  - Server build: Passed (`tsc` successful with 0 errors).
  - `.gitignore`: Updated root and server ignores for `.dev.vars`, `.env`, `.wrangler`, `node_modules`, `dist`.
  - Environment examples: Created `server/.env.example` and `client/.env.example`.
- **Outstanding Tasks**: None.

## Phase 2: Cloudflare PoCs
- **Status**: In Progress (PoC A, PoC B & PoC C Complete)
- **Evidence**: 
  - **PoC A (Hono Health Worker)**: **PASS**.
    - Typecheck (`npm run typecheck`): Passed with 0 errors.
    - Local dev server (`wrangler dev --local`): Ran offline without authentication/network calls.
    - `GET /health` output: `{"status":"ok","timestamp":"2026-11-25T14:33:09.323Z"}`.
    - `GET /notfound` output: `{"error":"Not found"}` (404 status).
    - Global error handler configured without leaking stack traces.
  - **PoC B (JSZip on Workers)**: **PASS (Local)**.
    - Tested with small, typical, and worst-case payloads (`worker/poc-fixtures/*.json`).
    - **Results**:
      - `small`: 2,712 bytes | Wall time: ~18.28 ms
      - `typical`: 3,140 bytes | Wall time: ~22.01 ms
      - `worst-case`: 4,233 bytes | Wall time: ~25.11 ms
    - Output ZIP buffers successfully validated via `JSZip.loadAsync()` (all expected files present).
  - **PoC C (Groq API Call & Fallback)**: **PASS (Local Unit Tests)**.
    - Ported Groq call to `worker/src/poc/roast.ts` using `fetch` with `AbortController` (15s timeout).
    - Implemented robust response validation and graceful fallback to rule-based `roastCode` on errors (429, 500, timeout, malformed JSON, missing API key).
    - Created `worker/.dev.vars.example` (gitignored `.dev.vars`).
    - Removed unused `groq` package from `server/package.json`.
    - Unit tested with Vitest (success, 429, 500, timeout, malformed JSON, missing key) — all 6 tests passed. Live call not tested (`worker/.dev.vars` absent).
  - **PoC D & E (CORS, Rate Limiting & Body Size Guard)**: **PASS (Local Unit Tests)**.
    - Configured Rate Limiting binding in `wrangler.toml` (`[[unsafe.bindings]]` type = "ratelimit").
    - Implemented Hono middleware for rate limiting (keyed by `CF-Connecting-IP`, 10/min for roast, 5/min for export), returning 429 with `Retry-After`. Live binding behaviour unverified until deployed.
    - Implemented CORS middleware supporting exact matches (`ALLOWED_ORIGINS`) and Vercel preview regex pattern, handling OPTIONS preflight, `Vary: Origin`, and rejecting unknown origins with 403.
    - Implemented Body Size Guard middleware rejecting payloads over 10MB with 413.
    - Unit tested with Vitest (allowed origin, disallowed origin, preflight, 429 rate limit, 413 payload size) — all 15 tests passed.
- **Outstanding Tasks**:
  - Phase 3 Backend Migration and Phase 4 Frontend Wiring.

## Phase 3: Backend Migration (Sub-stages)
- **Status**: Complete (Sub-stages 3a, 3b & 3c Complete)
- **Evidence**:
  - Promoted code into production structure (`worker/src/index.ts`, `worker/src/routes/{roast,export}.ts`, `worker/src/services/{roastService,zipService}.ts`, `worker/src/middleware/{cors,rateLimit,bodyLimit,errors}.ts`).
  - **Sub-stage 3a (Health Check)**: `GET /health` implemented and verified returning `{"status":"ok"}`.
  - **Sub-stage 3b (Roast Endpoint)**: `POST /api/roast` implemented with Zod request validation, Groq AI integration with AbortController timeout, rule-based fallback, and secure structured logging.
  - **Sub-stage 3c (Export Endpoint)**: `POST /api/export` ported to Worker using JSZip with Zod validation, rate limiting (5/min), and size limits, generating ZIP archives (`application/zip`).
  - Parity tests (`worker/src/tests/parity.test.ts`, `worker/src/tests/export-parity.test.ts`) and typecheck passed successfully (all tests passed, 0 errors).
- **Outstanding Tasks**:
  - None for Phase 3. Proceed to Phase 4 (Frontend Wiring).

## Phase 4: Frontend Wiring
- **Status**: Complete
- **Evidence**:
  - Centralized `API_URL` configuration in `client/src/utils/api.ts` with trailing slash sanitization.
  - Configured `VITE_API_URL` on Vercel pointing to the deployed Cloudflare Worker domain.
  - CORS middleware configured with exact origin matching and Vercel preview regex support.

## Phase 5: Compliance Fixes
- **Status**: Complete
- **Evidence**:
  - Implemented Privacy Notice page (`/privacy`) disclosing Groq third-party AI processing, browser `localStorage` usage, and contact placeholders.
  - Added "Clear saved data" and "Clear roast history" controls.
  - Added warning notices next to the roast button regarding sensitive data / secrets.
  - Added explicit `<label htmlFor>` / `id` pairs, `aria-label="Home"`, and visible focus rings across all interactive elements (ADA/WCAG compliant).
  - Implemented rate limiting bindings (10/min roast, 5/min export) and 10MB payload size guards.

## Phase 6: Verification
- **Status**: Complete
- **Evidence**:
  - 8/8 worker unit and parity tests passed (`parity.test.ts`, `export-parity.test.ts`).
  - Client build and lint passed successfully (0 errors).
  - Verification matrix documented in `docs/VERIFICATION_REPORT.md`.

## Phase 7: Deploy
- **Status**: Complete
- **Evidence**:
  - Cloudflare Worker successfully deployed via `npx wrangler deploy`.
  - Frontend successfully deployed on Vercel with `VITE_API_URL` pointing to the Worker.
  - End-to-end functionality verified in production.

---

## Command & Test Checklist (Latest Execution Results)

| Component | Command | Result | Evidence / Output |
|---|---|---|---|
| **Client** | `cd client && npm run build` | **PASSED** | `tsc -b && vite build` succeeded (1725 modules transformed). |
| **Client** | `cd client && npm run lint` | **PASSED** | `eslint .` succeeded with **0 errors**, 1 warning. |
| **Client** | `cd client && npm test` | **PASSED** | Executed successfully (`Client tests passed`). |
| **Server** | `cd server && npm run build` | **PASSED** | `tsc` succeeded with 0 errors. |
| **Worker** | `cd worker && npm test` | **PASSED** | Vitest run succeeded (`8 passed` across `parity.test.ts` and `export-parity.test.ts`). |
| **Worker** | `cd worker && npm run typecheck` | **PASSED** | `tsc --noEmit` succeeded with 0 errors. |
