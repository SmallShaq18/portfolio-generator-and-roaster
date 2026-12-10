import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg mt-auto">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 text-sm sm:flex-row">
        <p className="text-text-muted">Built by Shaq with React + Tailwind.</p>
        <nav aria-label="Footer">
          <Link to="/privacy"
            className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-text underline underline-offset-4 transition hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text focus-visible:ring-offset-2 focus-visible:ring-offset-bg">
            Privacy Notice
          </Link>
        </nav>
      </div>
    </footer>
  );
}
