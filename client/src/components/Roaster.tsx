/*import { useState } from "react";

/* =======================
   Types
======================= 
type Intensity = "polite" | "medium" | "savage";
type Mode = "normal" | "meme";

interface Issue {
  id: string;
  text: string;
  hint?: string;
}

interface RoastResult {
  cringeScore: number;
  summary: string;
  positives: string[];
  issues: Issue[];
  priorities: string[];
}

interface HistoryItem {
  roast: RoastResult;
  timestamp: string;
}

/* =======================
   Subcomponents
======================= 

function RoastSettings({
  intensity,
  setIntensity,
  mode,
  setMode,
}: {
  intensity: Intensity;
  setIntensity: (val: Intensity) => void;
  mode: Mode;
  setMode: (val: Mode) => void;
}) {
  return (
    <div className="flex flex-wrap gap-4 items-center mb-6">
      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-400">Intensity:</label>
        <select
          value={intensity}
          onChange={(e) => setIntensity(e.target.value as Intensity)}
          className="bg-zinc-900 border border-gray-800 rounded px-3 py-1.5 text-sm"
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
        />
        <span className="text-sm">Meme mode 🤡</span>
      </label>
    </div>
  );
}

function CodeInput({
  code,
  setCode,
  context,
  setContext,
  language,
  setLanguage,
  onRoast,
}: any) {
  return (
    <div className="space-y-4">
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={12}
        placeholder="Paste your code here..."
        className="w-full bg-zinc-950 border border-gray-800 rounded-lg p-4 font-mono text-sm"
      />

      <div className="grid md:grid-cols-2 gap-4">
        <input
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder="Context (optional)"
          className="bg-zinc-950 border border-gray-800 rounded px-4 py-2"
        />
        <input
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          placeholder="Language (optional)"
          className="bg-zinc-950 border border-gray-800 rounded px-4 py-2"
        />
      </div>

      <button
        onClick={onRoast}
        className="px-8 py-3 bg-white text-black font-bold rounded"
      >
        Roast Me 🔥
      </button>
    </div>
  );
}

function HistoryCard({
  item,
  onCopy,
}: {
  item: HistoryItem;
  onCopy: () => void;
}) {
  return (
    <div className="border border-gray-800 rounded-lg p-5 bg-zinc-950">
      <div className="flex justify-between mb-2">
        <span className="text-sm text-gray-500">Roast</span>
        <span className="text-xl font-black">
          {item.roast.cringeScore}/10
        </span>
      </div>

      <p className="text-gray-300 text-sm mb-3">{item.roast.summary}</p>

      <button
        onClick={onCopy}
        className="text-sm text-gray-400 hover:text-white"
      >
        Copy roast →
      </button>
    </div>
  );
}

/* =======================
   Main Page
======================= 

export default function RoastPage() {
  const [code, setCode] = useState("");
  const [context, setContext] = useState("");
  const [language, setLanguage] = useState("");
  const [mode, setMode] = useState<Mode>("normal");
  const [intensity, setIntensity] = useState<Intensity>("medium");
  const [result, setResult] = useState<RoastResult | null>(null);

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [loadingRoast, setLoadingRoast] = useState(false);

  const userId = "guest";

  async function handleRoast() {
    if (!code.trim()) return alert("Paste some code first");

    setLoadingRoast(true);
    try {
      const res = await fetch("http://localhost:3001/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, context, language, mode, intensity }),
      });

      const data = await res.json();
      setResult(data);
    } catch {
      alert("Roast failed");
    } finally {
      setLoadingRoast(false);
    }
  }

  async function loadHistory() {
    setLoadingHistory(true);
    try {
      const res = await fetch(
        `http://localhost:3001/api/roast/history/${userId}`
      );
      const raw = await res.json();

      const list = Array.isArray(raw) ? raw : raw.history || [];
      setHistory([...list].reverse());
      setShowHistory(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingHistory(false);
    }
  }

  function copyRoast(roast: RoastResult) {
    navigator.clipboard.writeText(
      `Cringe score: ${roast.cringeScore}/10\n\n${roast.summary}`
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-black mb-6">Roast My Code</h1>

        <RoastSettings
          intensity={intensity}
          setIntensity={setIntensity}
          mode={mode}
          setMode={setMode}
        />

        <CodeInput
          code={code}
          setCode={setCode}
          context={context}
          setContext={setContext}
          language={language}
          setLanguage={setLanguage}
          onRoast={handleRoast}
        />

        {loadingRoast && (
          <p className="mt-6 text-gray-500">Roasting your code…</p>
        )}

        {result && (
          <div className="mt-10 border-t border-gray-900 pt-8">
            <h3 className="text-2xl font-bold mb-2">
              {result.cringeScore}/10
            </h3>
            <p className="text-gray-300">{result.summary}</p>
          </div>
        )}

        {/* History Toggle *
        <div className="mt-16 border-t border-gray-900 pt-10">
          {!showHistory && (
            <button
              onClick={loadHistory}
              className="text-gray-400 hover:text-white"
            >
              View roast history →
            </button>
          )}

          {loadingHistory && (
            <p className="text-gray-500 mt-4">Loading history…</p>
          )}

          {showHistory && history.length > 0 && (
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              {history.map((item, idx) => (
                <HistoryCard
                  key={idx}
                  item={item}
                  onCopy={() => copyRoast(item.roast)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}*/



 //frontend/src/components/CodeRoaster.tsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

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
  const [roast, setRoast] = useState<RoastResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState<RoastHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);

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
          intensity
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to roast code');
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
    } catch (err) {
      setError('Failed to roast your code. Try again!');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!roast) return;
    
    const text = `
🔥 CODE ROAST REPORT
Cringe Score: ${roast.cringeScore}/10
Language: ${roast.detectedLanguage}

SUMMARY:
${roast.summary}

POSITIVES:
${roast.positives.map(p => `✓ ${p}`).join('\n')}

ISSUES:
${roast.issues.map(i => `[${i.severity.toUpperCase()}] ${i.text}`).join('\n')}

PRIORITIES:
${roast.priorities.map((p, i) => `${i + 1}. ${p}`).join('\n')}
    `.trim();
    
    navigator.clipboard.writeText(text);
    alert('Roast copied to clipboard!');
  };

  const loadFromHistory = (item: RoastHistory) => {
    setRoast(item.response);
    setShowHistory(false);
  };

  const severityColor = (severity: string) => {
    switch(severity) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getCringeColor = (score: number) => {
    if (score <= 3) return 'text-green-600';
    if (score <= 6) return 'text-yellow-600';
    return 'text-red-500';
  };

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="relative max-w-7xl mx-auto">
        {/* Back Link */}
        <div className="">
          <Link
            to="/"
            className="inline-block text-white/70 font-black text-sm hover:text-white transform hover:scale-105 transition-all"
          >
            ← Back
          </Link>
        </div>
        {/* Header */}
        <div className="text-center mb-12 transform -rotate-1">
          <div className="inline-block px-12 py-8 transform rotate-1">
            <h1 className="text-4xl font-black text-white mb-4">
              CODE ROASTER
            </h1>
            <p className="text-1xl text-white/70">
              AI-Powered Code Review with Attitude
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Input */}
          <div className="space-y-6">
            {/* Mode & Intensity */}
            <div className="border border-white/90 p-6 rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-black text-white mb-2">MODE</label>
                  <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value as any)}
                    className="w-full px-4 py-2 bg-black text-white font-bold rounded border-2 border-white"
                  >
                    <option value="normal">😄 Normal</option>
                    <option value="meme">💀 Meme Mode</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-black text-white mb-2">INTENSITY</label>
                  <select
                    value={intensity}
                    onChange={(e) => setIntensity(e.target.value as any)}
                    className="w-full px-4 py-2 bg-black text-white font-bold rounded border-2 border-white"
                  >
                    <option value="polite">😊 Polite</option>
                    <option value="medium">🔥 Medium</option>
                    <option value="savage">💀 Savage</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Language & Context */}
            <div className="border border-white p-6 rounded-lg space-y-4">
              <div>
                <label className="block text-sm font-black text-white mb-2">
                  LANGUAGE (Optional - Auto-detect)
                </label>
                <input
                  type="text"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  placeholder="e.g., JavaScript, Python, TypeScript"
                  className="w-full px-4 py-2 bg-black text-white font-mono rounded border-2 border-white"
                />
              </div>
              <div>
                <label className="block text-sm font-black text-white mb-2">
                  CONTEXT (Optional)
                </label>
                <input
                  type="text"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="e.g., This is legacy code, Working on optimization"
                  className="w-full px-4 py-2 bg-black text-white font-mono rounded border-2 border-white"
                />
              </div>
            </div>

            {/* Code Input */}
            <div className="bg-white p-3   rounded-lg">
              <label className="block text-2xl font-black text-black mb-4">
                PASTE YOUR CODE ↓
              </label>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your code here..."
                rows={16}
                className="w-full px-4 py-3 bg-black text-white font-mono text-sm rounded border-2 border-black focus:outline-none resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleRoast}
                disabled={isLoading}
                className={`flex-1 px-8 py-4 text-2xl font-black rounded transition-all ${
                  isLoading
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-white/80 text-black hover:bg-white transform hover:scale-105'
                }`}
              >
                {isLoading ? 'ROASTING...' : 'ROAST IT!'}
              </button>
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="px-6 py-4 bg-gray-800 text-white font-black rounded hover:bg-gray-700 transition-colors"
              >
                HISTORY
              </button>
            </div>

            {error && (
              <div className="bg-red-600 p-4 rounded">
                <p className="text-white font-bold">{error}</p>
              </div>
            )}
          </div>

          {/* Right: Results */}
          <div>
            {showHistory ? (
              <div className="bg-white p-6 rounded-lg">
                <h2 className="text-2xl font-black text-black mb-4">ROAST HISTORY</h2>
                {history.length === 0 ? (
                  <p className="text-black">No history yet. Roast some code!</p>
                ) : (
                  <div className="space-y-2">
                    {history.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => loadFromHistory(item)}
                        className="w-full text-left p-4 bg-black text-white rounded hover:bg-gray-900 transition-colors"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <p className="font-mono text-sm truncate">{item.code}</p>
                            <p className="text-xs mt-1 opacity-70">
                              {item.language} • {new Date(item.timestamp).toLocaleDateString()}
                            </p>
                            <p className="text-xs italic mt-1 opacity-70">
                              Click to expand
                            </p>
                          </div>
                          <span className={`ml-2 font-black ${getCringeColor(item.response.cringeScore)}`}>
                            {item.response.cringeScore}/10
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : roast ? (
              <div className="space-y-6">
                {/* Cringe Score */}
                <div className="bg-white p-6 rounded-lg text-center">
                  <p className="text-sm font-black text-black mb-2">CRINGE SCORE</p>
                  <p className={`text-6xl font-black ${getCringeColor(roast.cringeScore)}`}>
                    {roast.cringeScore}/10
                  </p>
                  <p className="text-sm text-black mt-2">Language: {roast.detectedLanguage}</p>
                  <button
                    onClick={copyToClipboard}
                    className="mt-4 px-4 py-2 bg-black text-white font-bold rounded hover:bg-black/20 hover:text-black transition-colors"
                  >
                    Copy Report
                  </button>
                </div>

                {/* Summary */}
                <div className="bg-white p-6 rounded-lg">
                  <h3 className="text-xl font-black text-black mb-3">SUMMARY</h3>
                  <p className="text-black leading-relaxed">{roast.summary}</p>
                </div>

                {/* Positives */}
                {roast.positives.length > 0 && (
                  <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
                    <h3 className="text-xl font-black text-green-800 mb-3">✅ THE GOOD</h3>
                    <ul className="space-y-2">
                      {roast.positives.map((positive, i) => (
                        <li key={i} className="text-green-700 flex items-start gap-2">
                          <span className="text-green-600 font-bold">•</span>
                          <span>{positive}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Issues */}
                {roast.issues.length > 0 && (
                  <div className="bg-red-50 p-6 rounded-lg border-2 border-red-200">
                    <h3 className="text-xl font-black text-red-800 mb-3">⚠️ ISSUES FOUND</h3>
                    <div className="space-y-3">
                      {roast.issues.map((issue) => (
                        <div key={issue.id} className={`p-4 rounded border ${severityColor(issue.severity)}`}>
                          <div className="flex items-start justify-between mb-2">
                            <span className="font-black uppercase text-xs">{issue.severity}</span>
                            <span className="text-xs font-mono opacity-70">{issue.id}</span>
                          </div>
                          <p className="text-sm">{issue.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Priorities */}
                {roast.priorities.length > 0 && (
                  <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                    <h3 className="text-xl font-black text-blue-800 mb-3">  FIX PRIORITY</h3>
                    <ol className="space-y-2">
                      {roast.priorities.map((priority, i) => (
                        <li key={i} className="text-blue-700 flex items-start gap-3">
                          <span className="font-black text-blue-600">{i + 1}.</span>
                          <span>{priority}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            ) : (
              <div className="border border-white p-12 rounded-lg text-center h-full flex items-center justify-center">
                <div>
                  <p className="text-4xl mb-4">👨‍💻</p>
                  <p className="text-xl font-bold text-white">Paste your code and hit ROAST IT!</p>
                  <p className="text-sm text-gray-200 mt-2">Choose mode, intensity, and get detailed feedback</p>
                </div>
              </div>
            )}
          </div>
        </div>

        
      </div>
    </div>
  );
};


