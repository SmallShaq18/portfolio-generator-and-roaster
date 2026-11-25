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
- **Status**: In Progress (PoC A & PoC B Complete)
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
    - *Note on CPU limits*: Local timings are a rough guide. Real CPU limits (e.g. Free plan 10ms CPU limit vs Paid plan) must be checked against current Cloudflare docs and a deployed test.
- **Outstanding Tasks**:
  - PoC C: Groq API call with secret binding.
  - PoC D: CORS handling.
  - PoC E: Rate limiting binding.

## Phase 3: Backend Migration (Sub-stages)
- **Status**: Not started (Unverified)
- **Evidence**: None.
- **Outstanding Tasks**:
  - Sub-stage 3a: Health check endpoint (`/health`).
  - Sub-stage 3b: Roast endpoint (`/api/roast` with Groq & fallback).
  - Sub-stage 3c: Export endpoint (`/api/export` with JSZip generating ZIP buffers).

## Phase 4: Frontend Wiring
- **Status**: Not started (Unverified)
- **Evidence**: None.
- **Outstanding Tasks**:
  - Update `VITE_API_URL` configuration for Cloudflare Worker domain / Pages integration.
  - Configure CORS allowed origins.
  - Configure Vercel/Cloudflare environment variables.

## Phase 5: Compliance Fixes
- **Status**: Not started (Unverified)
- **Evidence**: None.
- **Outstanding Tasks**:
  - Implement/update privacy notice disclosing Groq third-party text processing and localStorage usage.
  - Review accessibility (ADA/WCAG compliance: alt text, aria-labels, form labels).
  - Implement robust rate limits and payload size limits.

## Phase 6: Verification
- **Status**: Not started (Unverified)
- **Evidence**: None.
- **Outstanding Tasks**:
  - Add and run tests (or manual verification checklist).
  - Verify functional parity between Express backend and Cloudflare Worker.

## Phase 7: Deploy
- **Status**: Not started (Requires explicit user approval)
- **Evidence**: None.
- **Outstanding Tasks**:
  - Final review and explicit user approval before running `wrangler deploy`.

---
**Exact next action**: Proceed to PoC C (Groq API call with secret binding).
