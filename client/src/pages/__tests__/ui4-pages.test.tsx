import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import LandingPage from '../HomePage';
import PrivacyNotice from '../PrivacyNotice';
import NotFound from '../NotFound';
import { ErrorBoundary } from '../../components/ui/ErrorBoundary';

function withRouter(ui: React.ReactNode) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe('UI4 secondary pages', () => {
  it('landing page offers both calls to action and no stock imagery', () => {
    withRouter(<LandingPage />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /generate portfolio/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /roast my code/i }).length).toBeGreaterThan(0);
    expect(document.querySelector('img')).toBeNull();
  });

  it('privacy notice keeps required disclosures', () => {
    withRouter(<PrivacyNotice />);
    expect(screen.getAllByText(/groq/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/localstorage/i).length).toBeGreaterThan(0);
  });

  it('404 page explains and links home', () => {
    withRouter(<NotFound />);
    expect(screen.getByRole('heading', { level: 1, name: /404/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /go home/i })).toHaveAttribute('href', '/');
  });

  it('error boundary shows friendly fallback and retry', async () => {
    function Bomb(): React.ReactNode {
      throw new Error('boom');
    }
    withRouter(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
  });
});
