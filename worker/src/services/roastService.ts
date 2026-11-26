export interface RoastInput {
  code: string;
  language?: string;
  context?: string;
  mode?: "normal" | "meme";
  intensity?: "polite" | "medium" | "savage";
  turnstileToken?: string;
}

export interface RoastIssue {
  id: string;
  severity: "low" | "medium" | "high";
  text: string;
  lineStart?: number;
  lineEnd?: number;
}

export interface RoastResponse {
  summary: string;
  cringeScore: number;
  positives: string[];
  issues: RoastIssue[];
  priorities: string[];
  detectedLanguage?: string;
  timestamp: number;
}

const GROQ_TIMEOUT_MS = 15000;

function detectLanguage(code: string): string {
  if (/import\s+React|const.*useState|<\/\w+>/.test(code)) return "jsx/tsx";
  if (/import.*from|export\s+(default|const)|async\s+function/.test(code)) return "javascript/typescript";
  if (/def\s+\w+\(|import\s+\w+|print\(/.test(code)) return "python";
  if (/function\s+\w+\(|const\s+\w+\s*=/.test(code)) return "javascript";
  if (/<\?php|namespace\s+\w+/.test(code)) return "php";
  if (/public\s+class|System\.out\.println/.test(code)) return "java";
  if (/fn\s+\w+|let\s+mut/.test(code)) return "rust";
  if (/#include|int\s+main\(/.test(code)) return "c/c++";
  return "unknown";
}

export function roastCode(input: RoastInput): RoastResponse {
  const code = input.code;
  const detectedLanguage = input.language || detectLanguage(code);
  const issues: RoastIssue[] = [];
  const positives: string[] = [];
  let cringeScore = 3;

  const lines = code.split('\n').filter((line) => line.trim());

  const hasVar = /\bvar\b/.test(code);
  const hasAny = /:\s*any\b/.test(code);
  const hasConsoleLog = /console\.log/.test(code);
  const hasTodo = /TODO|FIXME|HACK/i.test(code);
  const hasLongLines = lines.some((line) => line.length > 120);
  const hasNestedCallbacks = /=>\s*{[^}]*=>\s*{/.test(code);
  const hasNoComments = !/\/\/|\/\*/.test(code);
  const hasMagicNumbers = /\b\d{2,}\b(?!px|rem|em|ms|s\b)/.test(code);
  const hasEval = /\beval\(/.test(code);
  const hasTripleEquals = code.includes('==') && !code.includes('===');

  if (/const|let/.test(code) && !hasVar) {
    positives.push("Using modern variable declarations (const/let) 👍");
  }
  if (/async|await/.test(code)) {
    positives.push("Good use of async/await for async operations");
  }
  if (/\/\/|\/\*/.test(code)) {
    positives.push("Code has comments - nice!");
  }

  if (hasVar) {
    cringeScore += 2;
    issues.push({
      id: "var-usage",
      severity: "medium",
      text: "Still using 'var'? Switch to 'const' or 'let' for better scoping"
    });
  }

  if (hasAny) {
    cringeScore += 3;
    issues.push({
      id: "any-type",
      severity: "high",
      text: "TypeScript's 'any' defeats the purpose of type safety. Use proper types!"
    });
  }

  if (hasConsoleLog) {
    cringeScore += 1;
    issues.push({
      id: "console-log",
      severity: "low",
      text: "console.log() found - remember to remove before production or use proper logging"
    });
  }

  if (hasTodo) {
    issues.push({
      id: "todo-comments",
      severity: "low",
      text: "TODO comments detected - track these in your issue tracker instead"
    });
  }

  if (hasLongLines) {
    cringeScore += 1;
    issues.push({
      id: "long-lines",
      severity: "low",
      text: "Some lines exceed 120 characters - consider breaking them up for readability"
    });
  }

  if (hasNestedCallbacks) {
    cringeScore += 2;
    issues.push({
      id: "callback-hell",
      severity: "medium",
      text: "Nested callbacks detected (callback hell). Refactor to async/await"
    });
  }

  if (hasNoComments) {
    cringeScore += 1;
    issues.push({
      id: "no-comments",
      severity: "low",
      text: "No comments found - add documentation for complex logic"
    });
  }

  if (hasMagicNumbers) {
    cringeScore += 1;
    issues.push({
      id: "magic-numbers",
      severity: "medium",
      text: "Magic numbers detected - extract to named constants"
    });
  }

  if (hasEval) {
    cringeScore += 5;
    issues.push({
      id: "eval-usage",
      severity: "high",
      text: "eval() is a MAJOR security risk and performance issue. Remove immediately!"
    });
  }

  if (hasTripleEquals) {
    cringeScore += 2;
    issues.push({
      id: "loose-equality",
      severity: "medium",
      text: "Using '==' instead of '===' can cause type coercion bugs"
    });
  }

  cringeScore = Math.min(10, cringeScore);

  const isMeme = input.mode === "meme";
  let summary = "";
  if (cringeScore <= 3) {
    summary = isMeme
      ? "Not bad! This code is actually pretty solid 😎 Few issues but nothing major"
      : "Good code quality overall! A few minor improvements suggested.";
  } else if (cringeScore <= 6) {
    summary = isMeme
      ? "Okay okay, it works but... there's room for improvement 😅 Let's talk about these issues"
      : "Decent code with some concerns. Review the issues below to improve quality.";
  } else {
    summary = isMeme
      ? "Bro... 💀 We need to have a serious talk about this code. It works but at what cost?"
      : "Several significant issues detected. Please review and refactor before deployment.";
  }

  const priorities: string[] = [];
  const highIssues = issues.filter(i => i.severity === "high");
  const mediumIssues = issues.filter(i => i.severity === "medium");

  if (highIssues.length > 0) {
    priorities.push(`Fix critical issues first: ${highIssues.map(i => i.id).join(", ")}`);
  }
  if (mediumIssues.length > 0) {
    priorities.push(`Address medium severity issues: ${mediumIssues.map(i => i.id).join(", ")}`);
  }
  priorities.push("Review low severity issues when time permits");

  return {
    summary,
    cringeScore,
    positives: positives.length > 0 ? positives : ["Code compiles and runs 🎉"],
    issues: issues.length > 0 ? issues : [],
    priorities,
    detectedLanguage,
    timestamp: Date.now()
  };
}

export async function roastCodeWithAI(input: RoastInput, apiKey?: string): Promise<RoastResponse> {
  const key = apiKey || (typeof globalThis !== 'undefined' && (globalThis as any).process?.env?.GROQ_API_KEY);

  if (!key) {
    return roastCode(input);
  }

  const detectedLanguage = input.language || detectLanguage(input.code);
  const isMeme = input.mode === "meme";

  const toneBlock = isMeme
    ? `
Tone:
- Unhinged but smart
- Meme energy
- Sarcasm allowed
- Emojis everywhere 😂🔥💀
- Playfully judgmental
- Still educational (important!)
`
    : `
Tone:
- Senior developer
- Calm, witty, mentor-like
- Light humor
- Friendly emojis 😄
`;

  const intensityBlock = (() => {
    switch(input.intensity) {
      case "polite":
        return "- Roast lightly, encouraging tone 😄";
      case "savage":
        return "- Roast brutally, sarcastic and funny 🔥😂";
      default:
        return "- Roast normally, honest but friendly";
    }
  })();

  const systemPrompt = isMeme
    ? "You are a chaotic senior dev who roasts code like a meme page but still teaches."
    : "You are a senior developer doing a friendly, honest code review.";

  const contextNote = input.context ? `\n\nContext: ${input.context}` : "";

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), GROQ_TIMEOUT_MS);

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: `${systemPrompt}

${toneBlock}

${intensityBlock}

You MUST respond ONLY with valid JSON in this exact format:
{
  "summary": "A concise overview of the code quality (2-3 sentences)",
  "cringeScore": <number 1-10>,
  "positives": ["Good thing 1", "Good thing 2"],
  "issues": [
    {
      "id": "issue-1",
      "severity": "low|medium|high",
      "text": "Description of the issue and why it matters"
    }
  ],
  "priorities": ["Fix this first", "Then this", "Finally this"]
}

Be specific and actionable. No markdown, no code blocks, ONLY the JSON object.`
          },
          {
            role: 'user',
            content: `Language: ${detectedLanguage}${contextNote}\n\nCode:\n\`\`\`${detectedLanguage}\n${input.code}\n\`\`\``
          }
        ],
        temperature: isMeme ? 1.0 : 0.8,
        max_tokens: 1500,
        response_format: { type: "json_object" }
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return roastCode(input);
    }

    const data: any = await response.json();
    const roast = data.choices?.[0]?.message?.content;

    if (!roast) {
      return roastCode(input);
    }

    const parsed = JSON.parse(roast);

    return {
      summary: parsed.summary || "Code reviewed",
      cringeScore: typeof parsed.cringeScore === 'number' ? parsed.cringeScore : 5,
      positives: Array.isArray(parsed.positives) ? parsed.positives : [],
      issues: Array.isArray(parsed.issues) ? parsed.issues : [],
      priorities: Array.isArray(parsed.priorities) ? parsed.priorities : [],
      detectedLanguage,
      timestamp: Date.now()
    };
  } catch (err) {
    clearTimeout(timeoutId);
    return roastCode(input);
  }
}
