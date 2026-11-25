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
- **Status**: In Progress (PoC A Complete)
- **Evidence**: 
  - **PoC A (Hono Health Worker)**: **PASS**.
    - Typecheck (`npm run typecheck`): Passed with 0 errors.
    - Local dev server (`wrangler dev --local`): Ran offline without authentication/network calls.
    - `GET /health` output: `{"status":"ok","timestamp":"2026-11-25T14:33:09.323Z"}`.
    - `GET /notfound` output: `{"error":"Not found"}` (404 status).
    - Global error handler configured without leaking stack traces.
- **Outstanding Tasks**:
  - PoC B: JSZip CPU/size check on Workers runtime.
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
**Exact next action**: Proceed to PoC B (JSZip CPU/size check on Workers runtime).
