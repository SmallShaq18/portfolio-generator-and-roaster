import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { API_URL, getFriendlyErrorMessage } from '../utils/api';

interface RoastScore {
  overall: number;
  readability: number;
  security: number;
}

interface RoastFix {
  title: string;
  description: string;
  severity: "low" | "medium" | "high";
  beforeSnippet?: string;
  afterSnippet?: string;
}

interface RoastIssue {
  id: string;
  severity: "low" | "medium" | "high";
  text: string;
}

interface RoastResponse {
  tone: "professional" | "sarcastic" | "pirate" | "poet";
  source?: "groq" | "rule-based";
  scores: RoastScore;
  burns: string[];
  fixes: RoastFix[];
  rewrite?: string;
  verdict: string;
  summary: string;
  cringeScore: number;
  positives: string[];
  issues: RoastIssue[];
  priorities: string[];
  detectedLanguage?: string;
  timestamp: number;
}

interface RoastHistory {
  id: string;
  code: string;
  language?: string;
  response: RoastResponse;
  timestamp: number;
}

export const CodeRoaster: React.FC = () => {
  const [code, setCode] = useState('');
  const [inputMode, setInputMode] = useState<'code' | 'github' | 'url'>('code');
  const [githubUsername, setGithubUsername] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [language, setLanguage] = useState('');
  const [context, setContext] = useState('');
  const [tone, setTone] = useState<"professional" | "sarcastic" | "pirate" | "poet">('professional');
  const [turnstileToken] = useState('test-token');
  const [roast, setRoast] = useState<RoastResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState<RoastHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedSnippetKey, setCopiedSnippetKey] = useState<string | null>(null);
  const [ariaLiveMsg, setAriaLiveMsg] = useState('');

  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);

  // Focus results heading when new roast loads for screen-reader and keyboard accessibility
  useEffect(() => {
    if (roast && !isLoading) {
      resultsHeadingRef.current?.focus();
    }
  }, [roast, isLoading]);

  // Expose turnstile callback globally for widget
  useEffect(() => {
    (window as Window & { setTurnstileToken?: (token: string) => void }).setTurnstileToken = (token: string) => {
      if (token) {
        // Token captured
      }
    };
  }, []);
  useEffect(() => {
    const saved = localStorage.getItem('roast_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load history:', e);
      }
    }
  }, []);

  const handleRoast = async () => {
    const payload: any = {
      tone,
      turnstileToken,
      language: language || undefined,
      context: context || undefined,
    };

    if (inputMode === 'code') {
      if (!code.trim()) {
        setError('Please paste some code first!');
        return;
      }
      if (code.length > 5000) {
        setError('Code too long (max 5,000 characters). Please reduce your input size.');
        return;
      }
      payload.code = code;
    } else if (inputMode === 'github') {
      if (!githubUsername.trim()) {
        setError('Please enter a GitHub username!');
        return;
      }
      payload.githubUsername = githubUsername.trim();
    } else if (inputMode === 'url') {
      if (!portfolioUrl.trim()) {
        setError('Please enter a portfolio website URL!');
        return;
      }
      payload.url = portfolioUrl.trim();
    }

    setIsLoading(true);
    setError('');
    setRoast(null);

    try {
      const response = await fetch(`${API_URL}/api/roast`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw { status: response.status, message: errData.error || 'Failed to roast code' };
      }

      const data: RoastResponse = await response.json();
      setRoast(data);

      const displaySummary = inputMode === 'code'
        ? (code.substring(0, 100) + (code.length > 100 ? '...' : ''))
        : (inputMode === 'github' ? `GitHub: ${githubUsername}` : `URL: ${portfolioUrl}`);

      // Save to history
      const newEntry: RoastHistory = {
        id: Date.now().toString(),
        code: displaySummary,
        language: data.detectedLanguage,
        response: data,
        timestamp: Date.now()
      };
      const updatedHistory = [newEntry, ...history].slice(0, 10); // Keep last 10
      setHistory(updatedHistory);
      localStorage.setItem('roast_history', JSON.stringify(updatedHistory));
    } catch (err: unknown) {
      const errObj = err as { status?: number; message?: string };
      setError(getFriendlyErrorMessage(errObj.status, err));
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (index?: number) => {
    const roastData = index !== undefined ? history[index].response : roast;
    if (!roastData) return;

    const text = `I asked an AI to roast my code 😭

Overall score: ${roastData.scores?.overall || 5}/10
${roastData.verdict || roastData.summary}

"${roastData.burns?.[0] || roastData.issues?.[0]?.text || ''}"`;

    navigator.clipboard.writeText(text);

    if (index !== undefined) {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    }
  };

  const copySnippet = (snippet: string, key: string) => {
    navigator.clipboard.writeText(snippet);
    setCopiedSnippetKey(key);
    setAriaLiveMsg(`Copied fix snippet to clipboard`);
    setTimeout(() => {
      setCopiedSnippetKey(null);
      setAriaLiveMsg('');
    }, 2000);
  };

  const handleDownloadCard = () => {
    if (!roast) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, 1200, 630);

    // Border
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, 1160, 590);

    // Header / App Title
    ctx.fillStyle = '#a1a1aa';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('PORTFOLIO ROASTER — AI CODE REVIEW', 60, 80);

    // Tone Badge
    ctx.fillStyle = '#27272a';
    ctx.fillRect(1000, 55, 140, 40);
    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`TONE: ${(roast.tone || 'professional').toUpperCase()}`, 1015, 80);

    // Score
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 72px sans-serif';
    ctx.fillText(`${roast.scores?.overall || roast.cringeScore}/10`, 60, 180);
    ctx.fillStyle = '#71717a';
    ctx.font = '20px sans-serif';
    ctx.fillText('OVERALL SCORE', 60, 215);

    // Verdict / Summary
    ctx.fillStyle = '#e4e4e7';
    ctx.font = 'bold 26px sans-serif';
    wrapText(ctx, roast.verdict || roast.summary || '', 60, 290, 1080, 38);

    // Best Burn
    const bestBurn = roast.burns?.[0] || roast.issues?.[0]?.text || 'Clean code overall.';
    ctx.fillStyle = '#27272a';
    ctx.fillRect(60, 430, 1080, 130);

    ctx.fillStyle = '#f87171';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('🔥 TOP BURN / OBSERVATION:', 90, 470);

    ctx.fillStyle = '#fca5a5';
    ctx.font = '18px sans-serif';
    wrapText(ctx, `"${bestBurn}"`, 90, 505, 1020, 26);

    // Trigger download
    const link = document.createElement('a');
    link.download = 'code-roast-card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    setAriaLiveMsg('Downloaded roast card image successfully');
  };

  function wrapText(context: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
    const words = text.split(' ');
    let line = '';
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = context.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        context.fillText(line, x, y);
        line = words[n] + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    context.fillText(line, x, y);
  }

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your roast history?")) {
      localStorage.removeItem('roast_history');
      setHistory([]);
    }
  };

  const getScoreText = (val: number) => {
    if (val >= 8) return "Excellent (Secure & Clean)";
    if (val >= 6) return "Good (Minor Improvements)";
    if (val >= 4) return "Fair (Needs Refactoring)";
    return "Critical (Major Issues)";
  };

  const getSeverityBadge = (severity: "low" | "medium" | "high") => {
    switch (severity) {
      case "high":
        return <span className="px-2 py-0.5 text-xs font-bold bg-red-900/60 text-red-300 border border-red-700 rounded">High Severity</span>;
      case "medium":
        return <span className="px-2 py-0.5 text-xs font-bold bg-yellow-900/60 text-yellow-300 border border-yellow-700 rounded">Medium Severity</span>;
      default:
        return <span className="px-2 py-0.5 text-xs font-bold bg-blue-900/60 text-blue-300 border border-blue-700 rounded">Low Severity</span>;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Screen reader live announcement region */}
      <div className="sr-only" aria-live="polite">
        {ariaLiveMsg}
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <Link to="/" aria-label="Home" className="text-sm text-gray-500 hover:text-white mb-4 inline-block focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
              ← Back
            </Link>
            <h1 className="text-4xl md:text-5xl font-black mb-3">
              Roast My Code
            </h1>
            <p className="text-gray-400 text-lg">
              Get honest feedback on your code. Humour included.
            </p>
          </div>
          <div>
            <button
              onClick={handleClearHistory}
              className="text-xs text-gray-400 hover:text-white underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
            >
              Clear roast history
            </button>
          </div>
        </div>

        {/* Tone Selector (Accessible Radio Group) */}
        <fieldset className="mb-8 border border-gray-800 rounded-lg p-4 bg-zinc-950">
          <legend className="text-sm font-bold text-gray-300 mb-3">Select Review Tone:</legend>
          <div className="flex flex-wrap gap-6" role="radiogroup" aria-label="Review Tone">
            {[
              { id: 'professional', label: 'Professional 👔' },
              { id: 'sarcastic', label: 'Sarcastic 🔥' },
              { id: 'pirate', label: 'Pirate 🏴‍☠️' },
              { id: 'poet', label: 'Poet ✒️' }
            ].map((t) => (
              <label key={t.id} className="flex items-center gap-2 cursor-pointer text-sm text-gray-300 hover:text-white">
                <input
                  type="radio"
                  name="review-tone"
                  value={t.id}
                  checked={tone === t.id}
                  onChange={() => setTone(t.id as "professional" | "sarcastic" | "pirate" | "poet")}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span>{t.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Input Mode Selector */}
        <div className="flex border-b border-gray-800 mb-6" role="tablist" aria-label="Roast Source">
          {[
            { id: 'code', label: 'Paste Code 💻' },
            { id: 'github', label: 'GitHub Profile 🐙' },
            { id: 'url', label: 'Website URL 🌐' }
          ].map((mode) => (
            <button
              key={mode.id}
              role="tab"
              aria-selected={inputMode === mode.id}
              onClick={() => { setInputMode(mode.id as any); setError(''); }}
              className={`px-6 py-3 font-bold text-sm border-b-2 transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                inputMode === mode.id
                  ? 'border-white text-white'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <div className="space-y-4 mb-8">
          {inputMode === 'code' && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="code-input" className="block text-sm text-gray-400">Your code (max 5,000 chars)</label>
                <span className={`text-xs ${code.length > 5000 ? 'text-red-400 font-bold' : 'text-gray-500'}`}>
                  {code.length}/5000
                </span>
              </div>
              <textarea
                id="code-input"
                placeholder="Paste your code here..."
                value={code}
                onChange={(e) => setCode(e.target.value)}
                rows={12}
                className="w-full bg-zinc-950 border border-gray-800 rounded-lg px-4 py-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          )}

          {inputMode === 'github' && (
            <div>
              <label htmlFor="github-input" className="block text-sm text-gray-400 mb-2">GitHub Username</label>
              <input
                id="github-input"
                type="text"
                placeholder="e.g., torvalds, octocat"
                value={githubUsername}
                onChange={(e) => setGithubUsername(e.target.value)}
                className="w-full bg-zinc-950 border border-gray-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-2">Fetches your public GitHub profile and top repositories to roast.</p>
            </div>
          )}

          {inputMode === 'url' && (
            <div>
              <label htmlFor="url-input" className="block text-sm text-gray-400 mb-2">Portfolio Website URL</label>
              <input
                id="url-input"
                type="url"
                placeholder="https://myportfolio.com"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                className="w-full bg-zinc-950 border border-gray-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-2">Fetches the public HTML text from your secure HTTPS portfolio site to roast.</p>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="context-input" className="block text-sm text-gray-400 mb-2">Context (optional)</label>
              <input
                id="context-input"
                placeholder="e.g., 'Part of my React app'"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                className="w-full bg-zinc-950 border border-gray-800 rounded px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="language-input" className="block text-sm text-gray-400 mb-2">Language (optional)</label>
              <input
                id="language-input"
                placeholder="e.g., javascript"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-zinc-950 border border-gray-800 rounded px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Turnstile Widget Container */}
          <div className="py-2">
            <div id="cf-turnstile-widget" className="cf-turnstile" data-sitekey="1x00000000000000000000AA" data-callback="setTurnstileToken"></div>
            <p className="text-xs text-gray-500 mt-1">Protected by Cloudflare Turnstile</p>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleRoast}
              disabled={isLoading}
              className={`w-full md:w-auto px-8 py-3 font-bold rounded transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isLoading
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-black hover:bg-gray-200'
              }`}
            >
              {isLoading ? 'Roasting...' : 'Roast Me 🔥'}
            </button>
            <p className="text-xs text-yellow-500/90 font-medium">
              ⚠️ Warning: Do not paste API keys, passwords, secrets, or sensitive personal data. Submitted text is processed by Groq (third-party AI).
            </p>
          </div>

          <button
            onClick={() => setShowHistory((prev) => !prev)}
            className="w-full md:w-auto px-8 py-3 font-bold rounded transition bg-zinc-900 text-gray-300 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {showHistory ? 'Hide History' : `Show History (${history.length})`}
          </button>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-900/50 border border-red-800 rounded text-red-200" role="alert">
            {error}
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="mt-8 text-center text-gray-500" aria-live="polite">
            <p>Roasting your code...</p>
          </div>
        )}

        {/* Result */}
        {roast && !isLoading && (
          <div className="space-y-8 border-t border-gray-900 pt-8">
            {roast.source === "rule-based" && (
              <p role="status" aria-live="polite" className="rounded border border-yellow-800 bg-yellow-950/40 p-3 text-sm text-yellow-200">
                AI review was unavailable for this request, so this is a basic rule-based review.
              </p>
            )}

            {/* Scores & Verdict */}
            <div className="bg-zinc-950 border border-gray-800 rounded-lg p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Tone: {roast.tone}</span>
                  <h3 ref={resultsHeadingRef} tabIndex={-1} className="text-2xl font-bold mt-1 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded">Roast Verdict</h3>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-3xl font-black">{roast.scores?.overall || roast.cringeScore}/10</div>
                    <div className="text-xs text-gray-400 font-medium">{getScoreText(roast.scores?.overall || 5)}</div>
                  </div>
                  <button
                    onClick={handleDownloadCard}
                    aria-label="Download shareable PNG roast card"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded transition focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    Download Image 📥
                  </button>
                </div>
              </div>

              {/* Warning notice before sharing */}
              <p className="text-xs text-yellow-500/90 font-medium bg-yellow-950/40 border border-yellow-800/60 p-3 rounded">
                ⚠️ Warning: This downloadable card contains a burn and score derived from your submitted code. Please review the contents before sharing publicly.
              </p>

              <p className="text-gray-200 text-lg leading-relaxed">{roast.verdict || roast.summary}</p>

              {/* Sub-scores with text values */}
              {roast.scores && (
                <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-gray-900">
                  <div className="bg-zinc-900 p-3 rounded">
                    <div className="text-xs text-gray-400">Overall</div>
                    <div className="text-lg font-bold">{roast.scores.overall}/10</div>
                    <div className="text-xs text-gray-500">{getScoreText(roast.scores.overall)}</div>
                  </div>
                  <div className="bg-zinc-900 p-3 rounded">
                    <div className="text-xs text-gray-400">Readability</div>
                    <div className="text-lg font-bold">{roast.scores.readability}/10</div>
                    <div className="text-xs text-gray-500">{getScoreText(roast.scores.readability)}</div>
                  </div>
                  <div className="bg-zinc-900 p-3 rounded">
                    <div className="text-xs text-gray-400">Security</div>
                    <div className="text-lg font-bold">{roast.scores.security}/10</div>
                    <div className="text-xs text-gray-500">{getScoreText(roast.scores.security)}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Burns */}
            {roast.burns && roast.burns.length > 0 && (
              <div>
                <h4 className="text-lg font-bold mb-3">Key Burns & Observations 🔥</h4>
                <ul className="space-y-2">
                  {roast.burns.map((burn, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300">
                      <span className="text-red-500 mt-0.5">×</span>
                      <span>{burn}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actionable Fixes with Severity, Before/After & Collapsible "Why this matters" */}
            {roast.fixes && roast.fixes.length > 0 && (
              <div>
                <h4 className="text-lg font-bold mb-4">Prioritized Fixes 🛠️</h4>
                <div className="space-y-4">
                  {roast.fixes.map((fix, i) => (
                    <div key={i} className="border border-gray-800 rounded-lg p-5 bg-zinc-950 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h5 className="font-bold text-base text-yellow-400">{fix.title}</h5>
                        {getSeverityBadge(fix.severity || 'medium')}
                      </div>

                      {/* Collapsible Why This Matters */}
                      <details className="text-sm text-gray-300 bg-zinc-900/60 p-3 rounded border border-gray-800">
                        <summary className="font-semibold cursor-pointer text-blue-400 hover:text-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-500">
                          Why this matters
                        </summary>
                        <p className="mt-2 text-gray-300 leading-relaxed">{fix.description}</p>
                      </details>

                      {/* Before / After Snippets */}
                      {(fix.beforeSnippet || fix.afterSnippet) && (
                        <div className="grid md:grid-cols-2 gap-3 pt-2">
                          {fix.beforeSnippet && (
                            <div className="bg-zinc-900 border border-red-900/40 rounded p-3">
                              <div className="text-xs font-semibold text-red-400 mb-1">Before:</div>
                              <pre className="font-mono text-xs text-gray-300 overflow-x-auto"><code>{fix.beforeSnippet}</code></pre>
                            </div>
                          )}
                          {fix.afterSnippet && (
                            <div className="bg-zinc-900 border border-green-900/40 rounded p-3 relative group">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold text-green-400">After:</span>
                                <button
                                  onClick={() => copySnippet(fix.afterSnippet || '', `fix-${i}`)}
                                  className="text-xs bg-zinc-800 hover:bg-zinc-700 text-gray-300 px-2 py-0.5 rounded transition focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  {copiedSnippetKey === `fix-${i}` ? "Copied! ✓" : "Copy snippet"}
                                </button>
                              </div>
                              <pre className="font-mono text-xs text-gray-300 overflow-x-auto"><code>{fix.afterSnippet}</code></pre>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Full Rewritten Code Snippet */}
            {roast.rewrite && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-bold">Suggested Rewritten Code 🚀</h4>
                  <button
                    onClick={() => copySnippet(roast.rewrite || '', 'rewrite')}
                    className="text-xs bg-zinc-800 hover:bg-zinc-700 text-gray-300 px-3 py-1 rounded transition focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {copiedSnippetKey === 'rewrite' ? "Copied! ✓" : "Copy full rewrite"}
                  </button>
                </div>
                <div className="bg-zinc-950 border border-gray-800 rounded-lg p-4 overflow-x-auto">
                  <pre className="font-mono text-sm text-gray-200"><code>{roast.rewrite}</code></pre>
                </div>
              </div>
            )}

            {/* Code Highlighting */}
            {code && (
              <div>
                <h4 className="text-lg font-bold mb-3">Your Code</h4>
                <div className="bg-zinc-950 border border-gray-800 rounded-lg p-4 overflow-x-auto">
                  <pre className="font-mono text-sm">
                    {code.split("\n").map((line, idx) => {
                      const hasIssue = roast.burns?.some((burn) =>
                        burn && line.toLowerCase().includes(burn.toLowerCase().split(' ')[0])
                      );

                      return (
                        <div key={idx} className={hasIssue ? "bg-red-900/30" : ""}>
                          <span className="text-gray-600 mr-3 select-none">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-gray-300">{line}</span>
                        </div>
                      );
                    })}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}

        {/* History */}

        {showHistory && (
            <>
            {history.length > 0 && (
          <div className="mt-16 border-t border-gray-900 pt-12">
            <h3 className="text-2xl font-bold mb-6">Roast History</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {history.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-gray-800 rounded-lg p-5 bg-zinc-950"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-500">Tone: {item.response.tone || 'professional'}</span>
                    <span className="text-2xl font-black">{item.response.scores?.overall || item.response.cringeScore}/10</span>
                  </div>

                  <p className="text-gray-300 text-sm mb-3">{item.response.verdict || item.response.summary}</p>

                  {item.response.burns?.[0] && (
                    <div className="bg-gray-900 rounded p-3 text-sm text-gray-400 italic mb-3">
                      "{item.response.burns[0]}"
                    </div>
                  )}

                  <button
                    onClick={() => copyToClipboard(idx)}
                    className="text-sm text-gray-400 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  >
                    {copiedIndex === idx ? "Copied! ✓" : "Copy roast →"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        </>
        )}

        {history.length === 0 && !isLoading && !roast && (
          <div className="mt-16 text-center text-gray-600">
            <p>No roasts yet. Paste some code to get started.</p>
          </div>
        )}



      </div>
    </div>
  );
};
