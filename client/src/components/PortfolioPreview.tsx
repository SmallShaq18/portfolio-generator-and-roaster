// frontend/src/components/Preview.tsx

import React from 'react';
import type { PortfolioData, Template, Theme } from '../types/portfolio';
import { MinimalTemplate } from '../templates/Minimal';
import { ModernTemplate } from '../templates/modern';
import { CreativeTemplate } from '../templates/creative';

interface Props {
  data: PortfolioData;
  template: Template;
  theme: Theme;
  onTemplateChange: (template: Template) => void;
  onThemeChange: (theme: Theme) => void;
}

export const Preview: React.FC<Props> = ({ data, template, theme, onTemplateChange, onThemeChange }) => {
  const renderTemplate = () => {
    switch (template) {
      case 'minimal':
        return <MinimalTemplate data={data} theme={theme} />;
      case 'modern':
        return <ModernTemplate data={data} theme={theme} />;
      case 'creative':
        return <CreativeTemplate data={data} theme={theme} />;
      default:
        return <MinimalTemplate data={data} theme={theme} />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Template & Theme Controls */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Template Tabs */}
          <div className="flex gap-2" role="group" aria-label="Preview template">
            <button
              type="button"
              aria-pressed={template === 'minimal'}
              onClick={() => onTemplateChange('minimal')}
              className={`px-3 py-1 md:px-6 md:py-2.5 font-semibold rounded-lg transition-all ${
                template === 'minimal'
                  ? 'bg-black text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Minimal
            </button>
            <button
              type="button"
              aria-pressed={template === 'modern'}
              onClick={() => onTemplateChange('modern')}
              className={`px-3 py-1 md:px-6 md:py-2.5 font-semibold rounded-lg transition-all ${
                template === 'modern'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Modern
            </button>
            <button
              type="button"
              aria-pressed={template === 'creative'}
              onClick={() => onTemplateChange('creative')}
              className={`px-3 py-1 md:px-6 md:py-2.5 font-semibold rounded-lg transition-all ${
                template === 'creative'
                  ? 'bg-yellow-400 text-black shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Creative
            </button>
          </div>

          {/* Theme Toggle */}
          <div className="flex items-center ml-5 md:ml-0 gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label={`Preview theme: ${theme}. Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              onClick={() => onThemeChange(theme === 'light' ? 'dark' : 'light')}
              className={`relative min-w-11 min-h-11 w-14 h-7 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
                theme === 'dark' ? 'bg-gray-800' : 'bg-slate-400'
              }`}
            >
              <span aria-hidden="true"
                className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform pointer-events-none ${
                  theme === 'dark' ? 'transform translate-x-7' : ''
                }`}
              />
            </button>
            <span aria-hidden="true" className="text-sm font-medium text-gray-700 w-12">
              {theme === 'light' ? '☀️' : '🌙'}
            </span>
          </div>
        </div>
      </div>

      {/* Template Preview */}
      <div className="flex-1 bg-gray-200">
        <div className="min-h-full">
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
};