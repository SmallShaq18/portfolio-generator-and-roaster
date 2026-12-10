// frontend/src/App.tsx

import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router';
import LandingPage from './pages/HomePage';
import PrivacyNotice from './pages/PrivacyNotice';
import NotFound from './pages/NotFound';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { AppShell } from './components/layout/AppShell';

// Heavy routes are lazy-loaded so the landing page ships a lean main bundle.
// The roaster chunk also carries the roast-card canvas generation code.
const PortfolioBuilder = lazy(() => import('./pages/PortfolioBuilder'));
const CodeRoaster = lazy(() =>
  import('./components/Roaster').then((m) => ({ default: m.CodeRoaster })),
);

function RouteLoading() {
  return (
    <div role="status" aria-live="polite" className="px-6 py-20 text-center text-text-muted font-body">
      Loading…
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AppShell>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="generator"
            element={
              <Suspense fallback={<RouteLoading />}>
                <PortfolioBuilder />
              </Suspense>
            }
          />
          <Route
            path="/roast"
            element={
              <Suspense fallback={<RouteLoading />}>
                <CodeRoaster />
              </Suspense>
            }
          />
          <Route path="/privacy" element={<PrivacyNotice />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppShell>
    </ErrorBoundary>
  );
}

export default App;
