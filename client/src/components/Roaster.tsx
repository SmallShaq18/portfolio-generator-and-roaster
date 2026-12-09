import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { API_URL, getFriendlyErrorMessage } from '../utils/api';
import { Alert, Badge, Button, Card, Field, Input, RadioGroup, ScoreBar, Skeleton, Tabs, Textarea } from './ui';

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
    const variant = severity === "high" ? "error" : severity === "medium" ? "warning" : "neutral";
    const label = severity === "high" ? "High Severity" : severity === "medium" ? "Medium Severity" : "Low Severity";
    return <Badge variant={variant}>{label}</Badge>;
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Screen reader live announcement region */}
      <div className="sr-only" aria-live="polite">
        {ariaLiveMsg}
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <Link to="/" aria-label="Home" className="text-sm text-text-muted hover:text-text mb-4 inline-block rounded-brutal focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bg">
              ← Back
            </Link>
            <h1 className="text-4xl md:text-5xl font-black mb-3">
              Roast My Code
            </h1>
            <p className="text-text-muted text-lg">
              Get honest feedback on your code. Humour included.
            </p>
          </div>
          <div>
            <Button variant="ghost" size="sm" onClick={handleClearHistory}>
              Clear roast history
            </Button>
          </div>
        </div>

        {/* Tone Selector (Accessible Radio Group) */}
        <div className="mb-8">
          <RadioGroup
            legend="Select Review Tone:"
            name="review-tone"
            options={[
              { value: 'professional', label: 'Professional 👔' },
              { value: 'sarcastic', label: 'Sarcastic 🔥' },
              { value: 'pirate', label: 'Pirate 🏴‍☠️' },
              { value: 'poet', label: 'Poet ✒️' },
            ]}
            value={tone}
            onChange={(v) => setTone(v as "professional" | "sarcastic" | "pirate" | "poet")}
          />
        </div>

        {/* Input Mode Selector */}
        <Tabs
          label="Roast Source"
          tabs={[
            { id: 'code', label: 'Paste Code 💻' },
            { id: 'github', label: 'GitHub Profile 🐙' },
            { id: 'url', label: 'Website URL 🌐' },
          ]}
          activeId={inputMode}
          onChange={(id) => { setInputMode(id as 'code' | 'github' | 'url'); setError(''); }}
        >

        {/* Input Form */}
        <div className="space-y-4 mb-8">
          {inputMode === 'code' && (
            <div>
              <Field label="Your code (max 5,000 chars)" htmlFor="code-input">
                <div className="flex items-start gap-2">
                  <Textarea
                    id="code-input"
                    aria-describedby="code-counter"
                    placeholder="Paste your code here..."
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    rows={12}
                    className="font-mono text-sm"
                  />
                  <Button variant="secondary" size="sm" onClick={() => setCode('')} disabled={code.length === 0}>
                    Clear
                  </Button>
                </div>
              </Field>
              <span id="code-counter" aria-live="polite" className={`text-xs ${code.length > 5000 ? 'text-error-text font-bold' : 'text-text-muted'}`}>
                {code.length}/5000
              </span>
            </div>
          )}

          {inputMode === 'github' && (
            <Field label="GitHub Username" htmlFor="github-input" hint="Fetches your public GitHub profile and top repositories to roast.">
              <Input
                id="github-input"
                type="text"
                placeholder="e.g., torvalds, octocat"
                value={githubUsername}
                onChange={(e) => setGithubUsername(e.target.value)}
              />
            </Field>
          )}

          {inputMode === 'url' && (
            <Field label="Portfolio Website URL" htmlFor="url-input" hint="Fetches the public HTML text from your secure HTTPS portfolio site to roast.">
              <Input
                id="url-input"
                type="url"
                placeholder="https://myportfolio.com"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
              />
            </Field>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Context (optional)" htmlFor="context-input">
              <Input
                id="context-input"
                placeholder="e.g., 'Part of my React app'"
                value={context}
                onChange={(e) => setContext(e.target.value)}
              />
            </Field>

            <Field label="Language (optional)" htmlFor="language-input">
              <Input
                id="language-input"
                placeholder="e.g., javascript"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              />
            </Field>
          </div>
        </div>
        </Tabs>

          {/* Turnstile Widget Container */}
          <div className="py-2">
            <div id="cf-turnstile-widget" className="cf-turnstile" data-sitekey="1x00000000000000000000AA" data-callback="setTurnstileToken"></div>
            <p className="text-xs text-text-muted mt-1">Protected by Cloudflare Turnstile</p>
          </div>

          <div className="space-y-2">
            <Button onClick={handleRoast} disabled={isLoading} aria-busy={isLoading} className="w-full md:w-auto">
              {isLoading ? 'Roasting...' : 'Roast Me 🔥'}
            </Button>
            <p className="text-xs text-warning-text font-medium">
              ⚠️ Warning: Do not paste API keys, passwords, secrets, or sensitive personal data. Submitted text is processed by Groq (third-party AI).
            </p>
          </div>

          <Button variant="secondary" onClick={() => setShowHistory((prev) => !prev)} aria-expanded={showHistory} className="w-full md:w-auto">
            {showHistory ? 'Hide History' : `Show History (${history.length})`}
          </Button>

        {error && (
          <div className="mb-8">
            <Alert variant="error">{error}</Alert>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="mt-8 space-y-3">
            <p role="status" aria-live="polite" className="text-text-muted">Roasting your code...</p>
            <Skeleton label="Loading roast results" />
          </div>
        )}

        {/* Result */}
        {roast && !isLoading && (
          <div className="space-y-8 border-t-[3px] border-border pt-8">
            {roast.source === "rule-based" && (
              <Alert variant="warning" title="AI is resting">
                AI review was unavailable for this request, so this is a basic rule-based review.
              </Alert>
            )}

            {/* Scores & Verdict */}
            <Card className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-text-muted font-semibold">Tone: {roast.tone}</span>
                  <h3 ref={resultsHeadingRef} tabIndex={-1} className="text-2xl font-bold mt-1 rounded-brutal focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember">Roast Verdict</h3>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-3xl font-black">{roast.scores?.overall || roast.cringeScore}/10</div>
                    <div className="text-xs text-text-muted font-medium">{getScoreText(roast.scores?.overall || 5)}</div>
                  </div>
                  <Button size="sm" onClick={handleDownloadCard} aria-label="Download shareable PNG roast card">
                    Download Image 📥
                  </Button>
                </div>
              </div>

              {/* Roast card preview (same data the PNG download renders) */}
              <div aria-label={`Roast card preview: overall score ${roast.scores?.overall || roast.cringeScore} out of 10, tone ${roast.tone || 'professional'}`} className="border-[3px] border-border rounded-brutal bg-bg text-text p-4 space-y-2">
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold">Portfolio Roaster — AI Code Review</p>
                <p className="text-2xl font-black">{roast.scores?.overall || roast.cringeScore}/10 <span className="text-xs font-semibold text-text-muted">OVERALL SCORE · TONE: {(roast.tone || 'professional').toUpperCase()}</span></p>
                <p className="font-bold">{roast.verdict || roast.summary}</p>
                {(roast.burns?.[0] || roast.issues?.[0]?.text) && (
                  <p className="text-sm bg-surface border-[3px] border-border rounded-brutal p-3">Top burn: &ldquo;{roast.burns?.[0] || roast.issues?.[0]?.text}&rdquo;</p>
                )}
              </div>

              {/* Warning notice before sharing */}
              <p className="text-xs text-warning-text font-medium bg-warning-soft border-[3px] border-warning p-3 rounded-brutal">
                ⚠️ Warning: This downloadable card contains a burn and score derived from your submitted code. Please review the contents before sharing publicly.
              </p>

              <p className="text-text text-lg leading-relaxed">{roast.verdict || roast.summary}</p>

              {/* Sub-scores with text values */}
              {roast.scores && (
                <div className="grid md:grid-cols-3 gap-4 pt-4 border-t-[3px] border-border">
                  <div>
                    <ScoreBar label="Overall" value={roast.scores.overall} />
                    <div className="text-xs text-text-muted">{getScoreText(roast.scores.overall)}</div>
                  </div>
                  <div>
                    <ScoreBar label="Readability" value={roast.scores.readability} />
                    <div className="text-xs text-text-muted">{getScoreText(roast.scores.readability)}</div>
                  </div>
                  <div>
                    <ScoreBar label="Security" value={roast.scores.security} />
                    <div className="text-xs text-text-muted">{getScoreText(roast.scores.security)}</div>
                  </div>
                </div>
              )}
            </Card>

            {/* Burns */}
            {roast.burns && roast.burns.length > 0 && (
              <div>
                <h4 className="text-lg font-bold mb-3">Key Burns & Observations 🔥</h4>
                <ul className="space-y-2">
                  {roast.burns.map((burn, i) => (
                    <li key={i} className="flex items-start gap-2 text-text">
                      <span aria-hidden="true" className="text-error mt-0.5">×</span>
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
                    <div key={i} className="border-[3px] border-border rounded-brutal p-5 bg-surface text-text space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h5 className="font-bold text-base text-text">{fix.title}</h5>
                        {getSeverityBadge(fix.severity || 'medium')}
                      </div>

                      {/* Collapsible Why This Matters */}
                      <details className="text-sm text-text bg-bg p-3 rounded-brutal border-[3px] border-border">
                        <summary className="font-semibold cursor-pointer text-text underline rounded-brutal focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember">
                          Why this matters
                        </summary>
                        <p className="mt-2 text-text leading-relaxed">{fix.description}</p>
                      </details>

                      {/* Before / After Snippets */}
                      {(fix.beforeSnippet || fix.afterSnippet) && (
                        <div className="grid md:grid-cols-2 gap-3 pt-2">
                          {fix.beforeSnippet && (
                            <div className="bg-error-soft border-[3px] border-error rounded-brutal p-3">
                              <div className="text-xs font-semibold text-error-text mb-1">Before:</div>
                              <pre className="font-mono text-xs text-text overflow-x-auto"><code>{fix.beforeSnippet}</code></pre>
                            </div>
                          )}
                          {fix.afterSnippet && (
                            <div className="bg-success-soft border-[3px] border-success rounded-brutal p-3 relative group">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold text-success-text">After:</span>
                                <Button variant="secondary" size="sm" onClick={() => copySnippet(fix.afterSnippet || '', `fix-${i}`)}>
                                  {copiedSnippetKey === `fix-${i}` ? "Copied! ✓" : "Copy snippet"}
                                </Button>
                              </div>
                              <pre className="font-mono text-xs text-text overflow-x-auto"><code>{fix.afterSnippet}</code></pre>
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
                  <Button variant="secondary" size="sm" onClick={() => copySnippet(roast.rewrite || '', 'rewrite')}>
                    {copiedSnippetKey === 'rewrite' ? "Copied! ✓" : "Copy full rewrite"}
                  </Button>
                </div>
                <div className="bg-surface border-[3px] border-border rounded-brutal p-4 overflow-x-auto">
                  <pre className="font-mono text-sm text-text"><code>{roast.rewrite}</code></pre>
                </div>
              </div>
            )}

            {/* Code Highlighting */}
            {code && (
              <div>
                <h4 className="text-lg font-bold mb-3">Your Code</h4>
                <div className="bg-surface border-[3px] border-border rounded-brutal p-4 overflow-x-auto">
                  <pre className="font-mono text-sm">
                    {code.split("\n").map((line, idx) => {
                      const hasIssue = roast.burns?.some((burn) =>
                        burn && line.toLowerCase().includes(burn.toLowerCase().split(' ')[0])
                      );

                      return (
                        <div key={idx} className={hasIssue ? "bg-error-soft" : ""}>
                          <span aria-hidden="true" className="text-text-muted mr-3 select-none">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-text">{line}</span>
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
          <div className="mt-16 border-t-[3px] border-border pt-12">
            <h3 className="text-2xl font-bold mb-6">Roast History</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {history.map((item, idx) => (
                <Card
                  key={idx}
                  className="p-5 space-y-0"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-text-muted">Tone: {item.response.tone || 'professional'}</span>
                    <span className="text-2xl font-black">{item.response.scores?.overall || item.response.cringeScore}/10</span>
                  </div>

                  <p className="text-text text-sm mb-3">{item.response.verdict || item.response.summary}</p>

                  {item.response.burns?.[0] && (
                    <div className="bg-bg border-[3px] border-border rounded-brutal p-3 text-sm text-text-muted italic mb-3">
                      "{item.response.burns[0]}"
                    </div>
                  )}

                  <Button variant="ghost" size="sm" onClick={() => copyToClipboard(idx)}>
                    {copiedIndex === idx ? "Copied! ✓" : "Copy roast →"}
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        )}
        </>
        )}

        {history.length === 0 && !isLoading && !roast && (
          <div className="mt-16 text-center text-text-muted">
            <p>No roasts yet. Paste some code to get started.</p>
          </div>
        )}



      </div>
    </div>
  );
};
