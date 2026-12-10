import React from 'react';
import { Link } from 'react-router';
import { Mascot } from './Mascot';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

/**
 * Error boundary that catches rendering errors and shows a friendly fallback.
 * Includes links to recover and clear saved data if the error is persistent.
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // In production, you would log this to a monitoring service
    // For now, log to console for debugging
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  handleClearData = () => {
    if (window.confirm("Clear all saved portfolio state and roast history? This cannot be undone.")) {
      localStorage.removeItem('portfolio_app_state');
      localStorage.removeItem('roast_history');
      localStorage.removeItem('portfolio');
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-bg text-text flex flex-col items-center justify-center px-6 py-20 font-body">
          <div className="max-w-2xl w-full text-center">
            <div className="flex justify-center mb-6">
              <Mascot variant="ash" className="w-16 h-16" decorative={true} />
            </div>

            <h1 className="text-4xl md:text-5xl font-black mb-4">Something went wrong</h1>

            <p className="text-xl text-text-muted mb-4">
              The page ran into an error. This happens sometimes.
            </p>

            <p className="text-text-muted mb-10">
              Your saved data is still in your browser. Try reloading or clearing saved data if the problem persists.
            </p>

            {this.state.error && (
              <details className="mb-10 text-left bg-surface border border-border rounded p-4">
                <summary className="cursor-pointer font-semibold text-text mb-2 focus:outline-none focus:ring-2 focus:ring-ember rounded">
                  Error details (for debugging)
                </summary>
                <pre className="text-sm text-text-muted overflow-x-auto whitespace-pre-wrap">
                  {this.state.error.message}
                  {this.state.error.stack && `\n\n${this.state.error.stack}`}
                </pre>
              </details>
            )}

            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <button
                onClick={this.handleRetry}
                className="px-6 py-3 bg-text text-bg rounded hover:bg-ember-soft transition focus:outline-none focus:ring-2 focus:ring-ember font-bold"
              >
                Try Again
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 border-2 border-border rounded hover:bg-ember-soft hover:text-on-ember-soft transition focus:outline-none focus:ring-2 focus:ring-ember font-bold"
              >
                Reload Page
              </button>
              <Link
                to="/"
                className="px-6 py-3 border-2 border-border rounded hover:bg-ember-soft hover:text-on-ember-soft transition focus:outline-none focus:ring-2 focus:ring-ember font-bold"
              >
                Go Home
              </Link>
            </div>

            <div className="text-sm text-text-muted">
              <p className="mb-2">Still seeing this error?</p>
              <button
                onClick={this.handleClearData}
                className="text-text underline hover:text-ember focus:outline-none focus:ring-2 focus:ring-ember rounded"
              >
                Clear saved data and reload
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}