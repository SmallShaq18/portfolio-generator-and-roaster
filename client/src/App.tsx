// frontend/src/App.tsx

import { Link } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Builder } from './components/Builder';
import { Preview } from './components/PortfolioPreview';
import {CodeRoaster} from './components/Roaster';
import LandingPage from './pages/HomePage';
import PrivacyNotice from './pages/PrivacyNotice';
import NotFound from './pages/NotFound';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import type { AppState, PortfolioData, Template, Theme } from './types/portfolio';
import { loadState, saveState, debounce } from './utils/storage';
import { API_URL, getFriendlyErrorMessage } from './utils/api';
import { Home } from 'lucide-react';
import { AppShell } from './components/layout/AppShell';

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
        throw { status: response.status, message: 'Export failed' };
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
    } catch (error: unknown) {
      console.error('Export error:', error);
      const errObj = error as { status?: number };
      setExportError(getFriendlyErrorMessage(errObj.status, error));
    } finally {
      setIsExporting(false);
    }
  };

  const handleClearSavedData = () => {
    if (window.confirm("Are you sure you want to clear all saved portfolio state and roast history? This cannot be undone.")) {
      localStorage.removeItem('portfolio_app_state');
      localStorage.removeItem('roast_history');
      localStorage.removeItem('portfolio');
      window.location.reload();
    }
  };

  return (
    <div className=" flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-black text-white shadow-lg">
        <div className="md:hidden">
                  <Link
                    to="/"
                    aria-label="Home"
                    className="inline-block text-white/70 m-2 font-black text-sm hover:text-white transform hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  >
                    ← Back
                  </Link>
                </div>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Link to="/" aria-label="Home" className="hidden md:block mr-6 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
              <Home size={24} />
            </Link>
            <h1 className="text-2xl font-bold">Portfolio Generator</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleClearSavedData}
              className="text-xs text-gray-400 hover:text-white underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
            >
              Clear saved data
            </button>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="md:hidden px-5 py-2 bg-white text-black rounded-lg hover:bg-gray-100 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {showPreview ? 'Edit' : 'Preview'}
            </button>
          </div>
        </div>
      </header>

      {exportError && (
        <div className="bg-red-50 border-b-2 border-red-200 px-6 py-3" role="alert">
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
          <div className={`${showPreview ? 'block' : 'hidden md:block'} h-full border-l-0 md:border-l-4 border-gray-300 `}>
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
    <ErrorBoundary>
      <AppShell>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="generator" element={<PortfolioBuilder />} />
          <Route path="/roast" element={<CodeRoaster />} />
          <Route path="/privacy" element={<PrivacyNotice />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppShell>
    </ErrorBoundary>
  );
}

export default App;
