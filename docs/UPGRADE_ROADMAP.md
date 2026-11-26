# Roast Expansion Roadmap

## U0: Design Note and Quota Plan
- **Status**: Complete
- **Evidence**: Created `docs/design-notes/ROAST_EXPANSION.md` covering request/response analysis, Groq free-tier limits verification table, proposed JSON schema with max lengths and Zod validation, backward compatibility, prompt-injection mitigations, and privacy disclosures.
- **Outstanding Tasks**: None.
- **Exact next action**: Proceed to U1 (Quota Protection).

## U1: Quota Protection (Turnstile, Tighter Limits, Budget Counter, Input Caps)
- **Status**: Not started (Unverified)
- **Evidence**: None.
- **Outstanding Tasks**:
  - Implement request caps, tighter rate limits, and budget tracking / abuse mitigation.
- **Exact next action**: Implement quota protection mechanisms upon U0 approval.

## U2: Structured Roast Output + Tone Selector
- **Status**: Not started (Unverified)
- **Evidence**: None.
- **Outstanding Tasks**:
  - Enhance structured JSON roast output and frontend tone selector options.
- **Exact next action**: Implement structured roast output and tone selector upon U1 completion.

## U3: Fix-it Suggestions Inside the Same Call + Results UI
- **Status**: Not started (Unverified)
- **Evidence**: None.
- **Outstanding Tasks**:
  - Extend Groq system prompt and response schema to return actionable fix-it suggestions in the same API call, and update results UI.
- **Exact next action**: Implement fix-it suggestions and results UI.

## U4: Roast Card as PNG (Client-side)
- **Status**: Not started (Unverified)
- **Evidence**: None.
- **Outstanding Tasks**:
  - Implement client-side export of roast results as a shareable PNG card.
- **Exact next action**: Implement client-side PNG card export.

## U5: Tests, Accessibility Pass, Docs
- **Status**: Not started (Unverified)
- **Evidence**: None.
- **Outstanding Tasks**:
  - Comprehensive test coverage, WCAG accessibility audit, and documentation updates.
- **Exact next action**: Run tests, accessibility pass, and documentation updates.

## U6: Optional: Streaming, GitHub Profile Roast, URL Roast
- **Status**: Not started (Unverified)
- **Evidence**: None.
- **Outstanding Tasks**:
- **Exact next action**: Evaluate optional advanced features upon prior phase completion.
