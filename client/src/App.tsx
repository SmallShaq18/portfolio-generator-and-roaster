// frontend/src/App.tsx

import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Builder } from './components/Builder';
import { Preview } from './components/PortfolioPreview';
import { CodeRoaster } from './components/Roaster';
import type { AppState, PortfolioData, Template, Theme } from './types/portfolio';
import { loadState, saveState, debounce } from './utils/storage';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function PortfolioBuilder() {
  const [state, setState] = useState<AppState>(loadState());
  const [showPreview, setShowPreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState('');

  // Debounced save to localStorage
  const debouncedSave = useCallback(
    debounce((newState: AppState) => {
      saveState(newState);
    }, 500),
    []
  );

  useEffect(() => {
    debouncedSave(state);
  }, [state, debouncedSave]);

  const handleDataChange = (data: PortfolioData) => {
    setState(prev => ({ ...prev, data }));
  };

  const handleTemplateChange = (template: Template) => {
    setState(prev => ({ ...prev, selectedTemplate: template }));
  };

  const handleThemeChange = (theme: Theme) => {
    setState(prev => ({ ...prev, theme }));
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportError('');

    try {
      const response = await fetch(`${API_URL}/api/export`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: state.data,
          template: state.selectedTemplate,
          theme: state.theme,
        }),
      });

      if (!response.ok) {
        throw new Error('Export failed');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `portfolio-${state.data.bio.name.replace(/\s+/g, '-').toLowerCase()}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export error:', error);
      setExportError('Failed to export portfolio. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className=" flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Portfolio Generator</h1>
          <div className="flex gap-4 items-center">
            <Link
              to="/roaster"
              className="px-5 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-300 font-bold transition-colors"
            >
              🔥 Code Roaster
            </Link>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="md:hidden px-5 py-2 bg-white text-blue-600 rounded-lg hover:bg-gray-100 font-semibold transition-colors"
            >
              {showPreview ? 'Edit' : 'Preview'}
            </button>
          </div>
        </div>
      </header>

      {exportError && (
        <div className="bg-red-50 border-b-2 border-red-200 px-6 py-3">
          <p className="text-center text-red-700 font-semibold">{exportError}</p>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full grid md:grid-cols-2 grid-cols-1">
          {/* Builder */}
          <div className={`${showPreview ? 'hidden md:block' : ''} h-full`}>
            <Builder
              data={state.data}
              template={state.selectedTemplate}
              theme={state.theme}
              onDataChange={handleDataChange}
              onTemplateChange={handleTemplateChange}
              onThemeChange={handleThemeChange}
              onExport={handleExport}
              isExporting={isExporting}
            />
          </div>

          {/* Preview */}
          <div className={`${showPreview ? 'block' : 'hidden md:block'} h-full border-l-4 border-gray-300`}>
            <Preview
              data={state.data}
              template={state.selectedTemplate}
              theme={state.theme}
              onTemplateChange={handleTemplateChange}
              onThemeChange={handleThemeChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
      <Routes>
        <Route path="/" element={<PortfolioBuilder />} />
        <Route path="/roaster" element={<CodeRoaster />} />
      </Routes>
  );
}

export default App;