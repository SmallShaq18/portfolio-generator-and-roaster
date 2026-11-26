import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { API_URL, getFriendlyErrorMessage } from '../utils/api';

interface RoastIssue {
  id: string;
  severity: "low" | "medium" | "high";
  text: string;
}

interface RoastResponse {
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
  const [language, setLanguage] = useState('');
  const [context, setContext] = useState('');
  const [mode, setMode] = useState<'normal' | 'meme'>('normal');
  const [intensity, setIntensity] = useState<'polite' | 'medium' | 'savage'>('medium');
  const [turnstileToken, setTurnstileToken] = useState('test-token');
  const [roast, setRoast] = useState<RoastResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState<RoastHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Expose turnstile callback globally for widget
  useEffect(() => {
    (window as Window & { setTurnstileToken?: (token: string) => void }).setTurnstileToken = (token: string) => setTurnstileToken(token);
  }, []);

  // Load history from localStorage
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
    if (!code.trim()) {
      setError('Please paste some code first!');
      return;
    }

    if (code.length > 5000) {
      setError('Code too long (max 5,000 characters). Please reduce your input size.');
      return;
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
        body: JSON.stringify({
          code,
          language: language || undefined,
          context: context || undefined,
          mode,
          intensity,
          turnstileToken
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw { status: response.status, message: errData.error || 'Failed to roast code' };
      }

      const data: RoastResponse = await response.json();
      setRoast(data);

      // Save to history
      const newEntry: RoastHistory = {
        id: Date.now().toString(),
        code: code.substring(0, 100) + (code.length > 100 ? '...' : ''),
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

Cringe score: ${roastData.cringeScore}/10
${roastData.summary}

"${roastData.issues[0]?.text}"`;

    navigator.clipboard.writeText(text);

    if (index !== undefined) {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your roast history?")) {
      localStorage.removeItem('roast_history');
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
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

        {/* Settings */}
        <div className="flex flex-wrap gap-4 items-center mb-6">
          <div className="flex items-center gap-2">
            <label htmlFor="intensity-select" className="text-sm text-gray-400">Intensity:</label>
            <select
              id="intensity-select"
              value={intensity}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setIntensity(e.target.value as 'polite' | 'medium' | 'savage')}
              className="bg-zinc-900 border border-gray-800 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="polite">Polite</option>
              <option value="medium">Medium</option>
              <option value="savage">Savage</option>
            </select>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={mode === "meme"}
              onChange={(e) => setMode(e.target.checked ? "meme" : "normal")}
              className="w-4 h-4 focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm">Meme mode 🤡</span>
          </label>
        </div>

        {/* Input Form */}
        <div className="space-y-4 mb-8">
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
          <div className="space-y-6 border-t border-gray-900 pt-8">
            {/* Summary */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-2xl font-bold">Roast Summary</h3>
                <div className="text-3xl font-black">{roast.cringeScore}/10</div>
              </div>
              <p className="text-gray-300 text-lg mb-2">{roast.summary}</p>
              {roast.detectedLanguage && (
                <p className="text-sm text-gray-500">Language: {roast.detectedLanguage}</p>
              )}
            </div>

            {/* Code Highlighting */}
            {code && (
              <div>
                <h4 className="text-lg font-bold mb-3">Your Code</h4>
                <div className="bg-zinc-950 border border-gray-800 rounded-lg p-4 overflow-x-auto">
                  <pre className="font-mono text-sm">
                    {code.split("\n").map((line, idx) => {
                      const hasIssue = roast.issues.some((issue) =>
                        issue.text && line.toLowerCase().includes(issue.text.toLowerCase().split(' ')[0])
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

            {/* Positives */}
            {roast.positives.length > 0 && (
              <div>
                <h4 className="text-lg font-bold mb-3">What You Did Well</h4>
                <ul className="space-y-2">
                  {roast.positives.map((positive, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300">
                      <span className="text-green-500 mt-0.5">✓</span>
                      <span>{positive}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Issues */}
            {roast.issues.length > 0 && (
              <div>
                <h4 className="text-lg font-bold mb-3">What's Messy</h4>
                <ul className="space-y-2">
                  {roast.issues.map((issue) => (
                    <li key={issue.id} className="flex items-start gap-2 text-gray-300">
                      <span className="text-red-500 mt-0.5">×</span>
                      <span>{issue.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Priorities */}
            {roast.priorities.length > 0 && (
              <div>
                <h4 className="text-lg font-bold mb-3">Fix First</h4>
                <ul className="space-y-2">
                  {roast.priorities.map((priority, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300">
                      <span className="text-yellow-500 mt-0.5">→</span>
                      <span>{priority}</span>
                    </li>
                  ))}
                </ul>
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
                    <span className="text-sm text-gray-500">Roast</span>
                    <span className="text-2xl font-black">{item.response.cringeScore}/10</span>
                  </div>

                  <p className="text-gray-300 text-sm mb-3">{item.response.summary}</p>

                  {item.response.issues[0] && (
                    <div className="bg-gray-900 rounded p-3 text-sm text-gray-400 italic mb-3">
                      "{item.response.issues[0].text}"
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
