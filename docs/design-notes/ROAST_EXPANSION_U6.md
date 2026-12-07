# Design Note: Roast Expansion U6 (GitHub Profile Roast, URL Roast & Streaming)

## 1. Scope & Features
U6 introduces optional advanced roast input modes and real-time streaming:
1. **GitHub Profile Roast**: Input a GitHub username. The backend fetches public profile data (`https://api.github.com/users/{username}`) and public repositories (`https://api.github.com/users/{username}/repos?sort=updated&per_page=5`), aggregates their descriptions/languages into a portfolio summary, and passes it to the standard roast pipeline.
2. **URL Roast**: Input a live portfolio website URL. The backend fetches the public HTML (with strict SSRF protection, 5s timeout, 1MB max size, and rejecting private/local IPs), strips scripts/styles to extract text content, and roasts it.
3. **Streaming Roast (SSE)**: Optional Server-Sent Events (SSE) endpoint (`POST /api/roast/stream`) that streams the Groq AI response chunks back to the client using a Cloudflare Worker `ReadableStream`.

## 2. Data Collected & Third Parties
- **Data Collected**: Public GitHub username or public portfolio URL provided by the user.
- **Third Parties**:
  - **Groq API**: AI text generation (one call per roast).
  - **GitHub REST API**: Public profile and repository metadata retrieval (no credentials required; falls back gracefully if rate-limited).
  - **Target Website**: Public HTTP/HTTPS GET request for URL roasting.

## 3. Abuse Risk & Mitigations
- **SSRF & Scraping Abuse (URL Roast)**:
  - Strict protocol enforcement (`https:` only).
  - Domain validation blocking local/private IP ranges (`localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, `172.16-31.x.x`, `169.254.x.x`, `[::1]`).
  - Strict fetch limits: 5-second timeout, maximum response body size of 1MB, dropping binary / non-HTML content types.
- **Rate Limiting**: Reuses existing Cloudflare rate-limiting and daily budget KV guards (5 req/min, 500 req/day).
- **GitHub API Limits**: Handled gracefully with fallback messages if GitHub API returns 403/429.

## 4. Groq Quota & Token Impact
- **API Efficiency**: Exactly one Groq call per roast.
- **Token Impact**: Input payloads from GitHub profiles or scraped pages are capped at 5,000 characters (matching existing `roastInputSchema`), ensuring token usage remains within free-tier limits.

## 5. Compliance & Privacy
- **Privacy Notice**: Updated to disclose that GitHub usernames and public website URLs are fetched from public sources for the purpose of generating the AI roast.
- **Security & Accessibility**: All new UI inputs (GitHub username input, URL input) feature explicit labels, ARIA attributes, keyboard navigation, and secure escaping.
