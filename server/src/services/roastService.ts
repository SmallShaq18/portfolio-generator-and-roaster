// backend/src/services/roastService.ts

export interface RoastInput {
  code: string;
  language?: string;
  context?: string;
  mode?: "normal" | "meme";
  intensity?: "polite" | "medium" | "savage";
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

// Language detection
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


// AI-powered roast using Groq
export async function roastCodeWithAI(input: RoastInput): Promise<RoastResponse> {
  const GROQ_API_KEY = process.env.GROQ_API_KEY;
  
  if (!GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY not configured');
  }

  const detectedLanguage = input.language || detectLanguage(input.code);
  const isMeme = input.mode === "meme";

  // Tone configuration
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

  // Intensity configuration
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


  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`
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
    })
  });

  if (!response.ok) {
    throw new Error(`Groq API error: ${response.statusText}`);
  }

  const data: any= await response.json();
  const roast = data.choices?.[0]?.message?.content;
  
  if (!roast) {
    throw new Error('No roast generated');
  }

  const parsed = JSON.parse(roast);

  return {
    summary: parsed.summary || "Code reviewed",
    cringeScore: parsed.cringeScore || 5,
    positives: parsed.positives || [],
    issues: parsed.issues || [],
    priorities: parsed.priorities || [],
    detectedLanguage,
    timestamp: Date.now()
  };
}

export function roastCode(input: RoastInput): RoastResponse {
  const code = input.code;
  const detectedLanguage = input.language || detectLanguage(code);
  const issues: RoastIssue[] = [];
  const positives: string[] = [];
  let cringeScore = 3;

  const lines = code.split('\n').filter((line) => line.trim());

  // Analyze code patterns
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

  // Check for positives
  if (/const|let/.test(code) && !hasVar) {
    positives.push("Using modern variable declarations (const/let) 👍");
  }
  if (/async|await/.test(code)) {
    positives.push("Good use of async/await for async operations");
  }
  if (/\/\/|\/\*/.test(code)) {
    positives.push("Code has comments - nice!");
  }

  // Generate issues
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

  // Cap cringe score
  cringeScore = Math.min(10, cringeScore);

  // Generate summary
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

  // Generate priorities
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
  /*const GROQ_API_KEY = process.env.GROQ_API_KEY;
  
  if (!GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY not configured');
  }

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are a brutally honest but funny code reviewer who roasts code with wit and sarcasm. 
Your roasts should be:
- Sharp and humorous but never mean-spirited
- Educational - point out real issues
- Creative with metaphors and comparisons
- Around 150-200 words
- End with a constructive note

Analyze the code and provide a single cohesive roast paragraph that flows naturally.`
        },
        {
          role: 'user',
          content: `Roast this code:\n\n\`\`\`\n${code}\n\`\`\``
        }
      ],
      temperature: 0.9,
      max_tokens: 500
    })
  });

  if (!response.ok) {
    throw new Error(`Groq API error: ${response.statusText}`);
  }

  const data: any = await response.json();
  const roast = data.choices?.[0]?.message?.content;
  
  if (!roast) {
    throw new Error('No roast generated');
  }

  return roast;
};*/




  /* Analyze code patterns
  const hasVar = /\bvar\b/.test(code);
  const hasAny = /:\s*any\b/.test(code);
  const hasConsoleLog = /console\.log/.test(code);
  const hasTodo = /TODO|FIXME|HACK/i.test(code);
  const hasLongLines = lines.some((line) => line.length > 120);
  const hasNestedCallbacks = /=>\s*{[^}]*=>\s*{/.test(code);
  const hasNoComments = !/\/\/|\/\.test(code);
  const hasMagicNumbers = /\b\d{2,}\b(?!px|rem|em|ms|s\b)/.test(code);
  const hasSingleLetterVars = /\b[a-z]\s*=/.test(code);
  const hasEval = /\beval\(/.test(code);
  const hasTripleEquals = code.includes('==') && !code.includes('===');
  const hasManyNestedIfs = (code.match(/if\s*\(/g) || []).length > 5;
  const hasLongFunction = lines.length > 100;

  // Generate specific roasts
  if (hasVar) {
    roasts.push(
      "🔥 Still using 'var'? What is this, 2015? Even Internet Explorer has moved on. Time to embrace 'const' and 'let' like the rest of us."
    );
  }

  if (hasAny) {
    roasts.push(
      "💀 TypeScript's 'any' type spotted! Congratulations, you've successfully turned TypeScript back into JavaScript. Why not just delete your type annotations while you're at it?"
    );
  }

  if (hasConsoleLog) {
    roasts.push(
      "🖨️ console.log() everywhere? I see you're debugging like it's 1999. Ever heard of actual debugging tools, or is that too sophisticated?"
    );
  }

  if (hasTodo) {
    roasts.push(
      "📝 TODO comments detected. These are like gym memberships - everyone has them, nobody uses them. Spoiler alert: You're never coming back to finish this."
    );
  }

  if (hasLongLines) {
    roasts.push(
      "📏 Those lines are longer than a CVS receipt. Ever heard of the 80-character rule? Or do you code on an IMAX screen?"
    );
  }

  if (hasNestedCallbacks) {
    roasts.push(
      "🏔️ Callback hell called, they want their pyramid back. Pro tip: async/await exists. It's been around since 2017. Use it."
    );
  }

  if (hasNoComments) {
    roasts.push(
      "🤐 Zero comments? Bold strategy. I'm sure future-you will love deciphering this cryptic masterpiece at 3 AM during a production outage."
    );
  }

  if (hasMagicNumbers) {
    roasts.push(
      "🎩 Magic numbers everywhere! This isn't Hogwarts. Use named constants so we know what '42' and '1337' actually mean."
    );
  }

  if (hasSingleLetterVars) {
    roasts.push(
      "🔤 Single-letter variable names? What are you, a mathematician? Your keyboard has 26 letters. Use more than one at a time."
    );
  }

  if (hasEval) {
    roasts.push(
      "☠️ eval() detected! This is a security vulnerability wrapped in bad decisions. Delete this before someone gets hurt."
    );
  }

  if (hasTripleEquals) {
    roasts.push(
      "⚠️ Using '==' instead of '==='? Enjoy your type coercion bugs. JavaScript's type system is weird enough without your help."
    );
  }

  if (hasManyNestedIfs) {
    roasts.push(
      "🌲 This many nested if statements? It's a Christmas tree of bad logic. Ever heard of guard clauses or early returns?"
    );
  }

  if (hasLongFunction) {
    roasts.push(
      "📚 This function is longer than a Russian novel. Break it down! Functions should do ONE thing, not solve world hunger."
    );
  }

  // Add general roasts if specific ones weren't triggered
  if (roasts.length === 0) {
    const generalRoasts = [
      "🎯 Your code works... but at what cost? My eyes are bleeding and my brain needs therapy.",
      "🍝 I've seen more structure in a bowl of spaghetti code. And the spaghetti was actually delicious.",
      "🏆 Congratulations! Your code is technically correct - the most disappointing kind of correct.",
      "😭 If code could cry, yours would be sobbing uncontrollably in the corner.",
      "🔥 This code is a dumpster fire wrapped in an enigma wrapped in questionable life choices.",
      "🎨 Your code reads like abstract art - nobody knows what it means, but everyone's afraid to ask.",
      "⚰️ The garbage collector took one look at your code and filed for early retirement.",
      "🎪 This code is like a circus - entertaining to watch, but you wouldn't want to be responsible for it.",
    ];
    roasts.push(generalRoasts[Math.floor(Math.random() * generalRoasts.length)]);
  }

  // Add a constructive closer
  const closers = [
    "\n\n💪 But hey, all great developers write terrible code sometimes. The key is to learn and improve. Keep coding!",
    "\n\n✨ Remember: The best code is code that's never written. But if you must write it, make it readable!",
    "\n\n🚀 Every bug is an opportunity to learn. You've got plenty of opportunities here. Use them wisely!",
    "\n\n🎓 In all seriousness, we all start somewhere. Keep practicing, refactoring, and learning. You'll get there!",
  ];

  roasts.push(closers[Math.floor(Math.random() * closers.length)]);

  return roasts.join('\n\n');
}
  const roasts: string[] = [];
  const lines = code.split('\n').filter((line) => line.trim());

  // Analyze code patterns
  const hasVar = /\bvar\b/.test(code);
  const hasAny = /:\s*any\b/.test(code);
  const hasConsoleLog = /console\.log/.test(code);
  const hasTodo = /TODO|FIXME|HACK/i.test(code);
  const hasLongLines = lines.some((line) => line.length > 120);
  const hasNestedCallbacks = /=>\s*{[^}]*=>\s*{/.test(code);
  const hasNoComments = !/\/\/|\/\.test(code);
  const hasMagicNumbers = /\b\d{2,}\b(?!px|rem|em|ms|s\b)/.test(code);
  const hasSingleLetterVars = /\b[a-z]\s*=/.test(code);
  const hasEval = /\beval\(/.test(code);
  const hasTripleEquals = code.includes('==') && !code.includes('===');
  const hasManyNestedIfs = (code.match(/if\s*\(/g) || []).length > 5;
  const hasLongFunction = lines.length > 100;

  // Generate specific roasts
  if (hasVar) {
    roasts.push(
      "🔥 Still using 'var'? What is this, 2015? Even Internet Explorer has moved on. Time to embrace 'const' and 'let' like the rest of us."
    );
  }

  if (hasAny) {
    roasts.push(
      "💀 TypeScript's 'any' type spotted! Congratulations, you've successfully turned TypeScript back into JavaScript. Why not just delete your type annotations while you're at it?"
    );
  }

  if (hasConsoleLog) {
    roasts.push(
      "🖨️ console.log() everywhere? I see you're debugging like it's 1999. Ever heard of actual debugging tools, or is that too sophisticated?"
    );
  }

  if (hasTodo) {
    roasts.push(
      "📝 TODO comments detected. These are like gym memberships - everyone has them, nobody uses them. Spoiler alert: You're never coming back to finish this."
    );
  }

  if (hasLongLines) {
    roasts.push(
      "📏 Those lines are longer than a CVS receipt. Ever heard of the 80-character rule? Or do you code on an IMAX screen?"
    );
  }

  if (hasNestedCallbacks) {
    roasts.push(
      "🏔️ Callback hell called, they want their pyramid back. Pro tip: async/await exists. It's been around since 2017. Use it."
    );
  }

  if (hasNoComments) {
    roasts.push(
      "🤐 Zero comments? Bold strategy. I'm sure future-you will love deciphering this cryptic masterpiece at 3 AM during a production outage."
    );
  }

  if (hasMagicNumbers) {
    roasts.push(
      "🎩 Magic numbers everywhere! This isn't Hogwarts. Use named constants so we know what '42' and '1337' actually mean."
    );
  }

  if (hasSingleLetterVars) {
    roasts.push(
      "🔤 Single-letter variable names? What are you, a mathematician? Your keyboard has 26 letters. Use more than one at a time."
    );
  }

  if (hasEval) {
    roasts.push(
      "☠️ eval() detected! This is a security vulnerability wrapped in bad decisions. Delete this before someone gets hurt."
    );
  }

  if (hasTripleEquals) {
    roasts.push(
      "⚠️ Using '==' instead of '==='? Enjoy your type coercion bugs. JavaScript's type system is weird enough without your help."
    );
  }

  if (hasManyNestedIfs) {
    roasts.push(
      "🌲 This many nested if statements? It's a Christmas tree of bad logic. Ever heard of guard clauses or early returns?"
    );
  }

  if (hasLongFunction) {
    roasts.push(
      "📚 This function is longer than a Russian novel. Break it down! Functions should do ONE thing, not solve world hunger."
    );
  }

  // Add general roasts if specific ones weren't triggered
  if (roasts.length === 0) {
    const generalRoasts = [
      "🎯 Your code works... but at what cost? My eyes are bleeding and my brain needs therapy.",
      "🍝 I've seen more structure in a bowl of spaghetti code. And the spaghetti was actually delicious.",
      "🏆 Congratulations! Your code is technically correct - the most disappointing kind of correct.",
      "😭 If code could cry, yours would be sobbing uncontrollably in the corner.",
      "🔥 This code is a dumpster fire wrapped in an enigma wrapped in questionable life choices.",
      "🎨 Your code reads like abstract art - nobody knows what it means, but everyone's afraid to ask.",
      "⚰️ The garbage collector took one look at your code and filed for early retirement.",
      "🎪 This code is like a circus - entertaining to watch, but you wouldn't want to be responsible for it.",
    ];
    roasts.push(generalRoasts[Math.floor(Math.random() * generalRoasts.length)]);
  }

  // Add a constructive closer
  const closers = [
    "\n\n💪 But hey, all great developers write terrible code sometimes. The key is to learn and improve. Keep coding!",
    "\n\n✨ Remember: The best code is code that's never written. But if you must write it, make it readable!",
    "\n\n🚀 Every bug is an opportunity to learn. You've got plenty of opportunities here. Use them wisely!",
    "\n\n🎓 In all seriousness, we all start somewhere. Keep practicing, refactoring, and learning. You'll get there!",
  ];

  roasts.push(closers[Math.floor(Math.random() * closers.length)]);

  return roasts.join('\n\n');
}*/