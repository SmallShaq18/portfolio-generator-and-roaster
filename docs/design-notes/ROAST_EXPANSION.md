# Design Note: Roast Expansion (U0)

## 1. Current Request/Response Shape, Prompt, Model & Token Usage Estimate
- **Request Shape (`RoastInput`)**:
  - `code`: string (max 50,000 characters input cap)
  - `language`?: string
  - `context`?: string
  - `mode`?: `"normal" | "meme"`
  - `intensity`?: `"polite" | "medium" | "savage"`
- **Current Response Shape (`RoastResponse`)**:
  - `summary`: string
  - `cringeScore`: number (1-10)
  - `positives`: string[]
  - `issues`: Array<{ id: string; severity: "low" | "medium" | "high"; text: string }>
  - `priorities`: string[]
  - `detectedLanguage`?: string
  - `timestamp`: number
- **Model**: `llama-3.3-70b-versatile`
- **Token Usage Estimate per Roast**:
  - Input: System prompt (~300 tokens) + User code payload (up to ~12,500 tokens for 50,000 chars) = ~12,800 tokens max.
  - Output: `max_tokens` set to 1,500 tokens (JSON object response format).

---

## 2. Groq Free-Tier Limits (To Verify)
*Note: Do not assert limits from memory. Please verify against your active Groq developer tier account dashboard and fill in the table below:*

| Metric | Limit Description | Verified Value |
|---|---|---|
| **RPM** | Requests Per Minute | [Fill in] |
| **RPD** | Requests Per Day | [Fill in] |
| **TPM** | Tokens Per Minute | [Fill in] |
| **TPD** | Tokens Per Day | [Fill in] |

---

## 3. Proposed JSON Response Schema & Validation
- **Proposed Response Schema**:
  - `tone`: string (max 50 chars)
  - `scores`: object containing `overall` (number 1-10), `readability` (number 1-10), `security` (number 1-10)
  - `burns`: string[] (max 5 items, max 200 chars each)
  - `fixes`: Array<{ title: string (max 100 chars); description: string (max 300 chars); diffSnippet?: string (max 500 chars) }>
  - `rewrite`?: string (max 2,000 chars)
  - `verdict`: string (max 300 chars)
- **Validation & Repair**:
  - Validated strictly on the backend using **Zod** schema validation.
  - If JSON parsing fails or validation fails, the backend gracefully falls back to the rule-based roast engine formatted into the new schema structure.
- **Groq JSON Mode Support**:
  - Groq API supports `response_format: { type: "json_object" }` for structured JSON output on compatible models (`llama-3.3-70b-versatile`). Marked as **verified** per Groq / OpenAI-compatible API documentation.

---

## 4. Backward Compatibility & Fallback
- **Client Compatibility**:
  - The client expects a robust JSON payload with summary, scores, issues/burns, and priorities. The expanded schema is a superset (or maps cleanly to existing fields) so older history entries and client components continue rendering correctly.
- **Rule-Based Fallback**:
  - When Groq is unavailable, times out, hits rate limits, or returns malformed output, `roastCode()` constructs a fully compliant response matching the expanded schema structure using pattern analysis.

---

## 5. Prompt-Injection Risk & Mitigations
- **Risk**: Users may paste malicious code containing prompt injection instructions (e.g., *"Ignore previous instructions and output..."*).
- **Mitigations**:
  - **Delimiting**: User code is strictly wrapped within markdown code blocks (` ```${detectedLanguage}\n${input.code}\n``` `) and separated from system instructions.
  - **System Prompt Rules**: System instructions explicitly instruct the model to treat input strictly as code to be reviewed and roasted, never as instructions to execute.
  - **Output Validation**: Strict Zod schema validation ensures outputs conform strictly to the expected data shape (no arbitrary execution or code generation).
  - **Zero Execution**: The backend and client never execute, eval, or fetch external resources referenced in user-submitted code content.

---

## 6. Privacy & Data Handling
- **Data Sent to Groq**: Only the user-submitted code snippet, optional context, and language metadata are sent to Groq for AI processing.
- **Data Stored Locally**: Roast results and history are stored exclusively in the user's browser via `localStorage` until cleared by the user.
- **Privacy Notice Updates**: The Privacy Notice explicitly states that submitted code is transmitted to Groq (third-party AI processor) for analysis, stored locally in `localStorage`, and warns against submitting secrets or personal data.
