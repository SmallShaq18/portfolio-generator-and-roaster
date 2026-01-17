// frontend/src/components/CodeRoaster.tsx

import React, { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const CodeRoaster: React.FC = () => {
  const [code, setCode] = useState('');
  const [roast, setRoast] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRoast = async () => {
    if (!code.trim()) {
      setError('Please paste some code first!');
      return;
    }

    setIsLoading(true);
    setError('');
    setRoast('');

    try {
      const response = await fetch(`${API_URL}/api/roast`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      });

      if (!response.ok) {
        throw new Error('Failed to roast code');
      }

      const data = await response.json();
      setRoast(data.roast);
    } catch (err) {
      setError('Failed to roast your code. The roaster is probably laughing too hard.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-5xl mx-auto">
        {/* Fun Header */}
        <div className="text-center mb-12 transform -rotate-1">
          <div className="inline-block bg-yellow-200 px-12 py-8 transform rotate-1">
            <h1 className="text-4xl font-black text-black mb-4">
              CODE ROASTER
            </h1>
            <p className="text-2xl font-bold text-gray-900">
              Prepare for brutal honesty (and some laughs)
            </p>
          </div>
        </div>

        {/* Code Input */}
        <div className="bg-yellow-200 p-8 mb-8 transform rotate-1">
          <div className="transform -rotate-1">
            <label className="block text-3xl font-black text-black mb-4">
              PASTE YOUR CODE HERE ↓
            </label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code... if you dare"
              rows={16}
              className="w-full px-6 py-4 bg-black text-yellow-200 font-mono text-sm border-4 border-black focus:outline-none focus:border-yellow-500 resize-none"
            />
          </div>
        </div>

        {/* Roast Button */}
        <div className="text-center mb-8">
          <button
            onClick={handleRoast}
            disabled={isLoading}
            className={`px-12 py-6 text-2xl font-black transform transition-all hover:scale-110 hover:rotate-3 ${
              isLoading
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-yellow-200 text-black hover:bg-yellow-100'
            }`}
            style={{ transform: 'rotate(-2deg)' }}
          >
            {isLoading ? 'ROASTING...' : 'ROAST IT!'}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-600 p-6 transform -rotate-1 mb-8">
            <p className="text-white font-bold text-xl text-center">{error}</p>
          </div>
        )}

        {/* Roast Result */}
        {roast && (
          <div className="bg-yellow-200 p-8 transform rotate-1">
            <div className="transform -rotate-1">
              <h3 className="text-4xl font-black text-black mb-6 flex items-center">
                <span className="text-3xl mr-3">🔥</span>
                THE VERDICT:
              </h3>
              <div className="bg-black p-6">
                <p className="text-yellow-200 text-lg leading-relaxed whitespace-pre-wrap font-mono">
                  {roast}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Back Link */}
        <div className="mt-12 text-center">
          <a
            href="/"
            className="inline-block px-8 py-4 bg-yellow-200 text-black font-black text-xl hover:bg-yellow-100 transform hover:scale-110 transition-all"
          >
            ← BACK TO PORTFOLIO BUILDER
          </a>
        </div>
      </div>
    </div>
  );
};