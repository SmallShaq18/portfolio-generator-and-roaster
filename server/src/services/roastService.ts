// backend/src/services/roastService.ts

export function roastCode(code: string): string {
  const roasts: string[] = [];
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