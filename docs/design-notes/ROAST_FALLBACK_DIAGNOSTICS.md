# Design Note: Roast Fallback Diagnostics

## Scope
Identify when a roast uses the local rule-based fallback instead of Groq, and reject Groq JSON that contains no scores or meaningful review content, without changing the existing one-call roast flow.

## Data Collected & Third Parties
- The existing submitted code continues to be sent to Groq for AI review; no new user data is collected.
- The response identifies whether the review came from Groq or the local fallback.
- Worker logs record only a categorized failure reason and, for HTTP errors, the status code. They never include submitted code, prompts, model output, API keys, or provider error text.
- Groq remains the only AI processor; no additional third parties are introduced.

## Abuse Risk
- No new endpoint, input, or capability is added. Existing input limits and rate limits remain in force.
- Diagnostics avoid user content and credentials, limiting log exposure.

## Groq Quota & Token Impact
- Keep exactly one Groq request per roast; do not retry failed requests.
- No additional token usage is introduced.
