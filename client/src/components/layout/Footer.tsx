import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t-[3px] border-border bg-bg mt-auto">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm sm:flex-row sm:px-6">
        <p className="text-text-muted">Built by Shaq with React + Tailwind.</p>
        <nav aria-label="Footer">
          <Link to="/privacy"
            className="inline-flex min-h-11 items-center px-2 font-bold text-text underline decoration-ember decoration-[3px] underline-offset-4 rounded-brutal focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bg">
            Privacy Notice
          </Link>
        </nav>
      </div>
    </footer>
  );
}
