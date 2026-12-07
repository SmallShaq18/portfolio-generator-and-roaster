## U6: Optional: Streaming, GitHub Profile Roast, URL Roast
- **Status**: Complete
- **Evidence**:
  - Created `docs/design-notes/ROAST_EXPANSION_U6.md` covering GitHub Profile Roast, URL Roast (with robust SSRF protection blocking private IPs, localhosts, internal domains, `.corp`, `.lan`, `.home`), and Streaming (SSE) architecture.
  - Implemented backend GitHub profile and URL fetch services (`worker/src/services/fetchService.ts`) and integrated them into `worker/src/routes/roast.ts`.
  - Added comprehensive Vitest tests (`worker/src/tests/roast-u6.test.ts`) covering SSRF protection, URL protocol checks, and username validation.
  - Updated React client (`client/src/components/Roaster.tsx`) with accessible input mode selector tabs ("Paste Code", "GitHub Profile", "Website URL") and dedicated inputs.
  - Verified successful test run (23/23 tests passing) and client build.
- **Outstanding Tasks**: None.
- **Exact next action**: Ready for final review and deployment preparation.