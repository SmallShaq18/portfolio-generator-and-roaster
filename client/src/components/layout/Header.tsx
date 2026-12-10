import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useTheme } from '../../lib/theme';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/generator', label: 'Portfolio Generator' },
  { to: '/roast', label: 'Roast My Code' },
  { to: '/privacy', label: 'Privacy Notice' },
] as const;

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); buttonRef.current?.focus(); }
    };
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, [menuOpen]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-11 items-center px-2 py-2 text-sm font-medium transition hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${isActive ? 'text-text underline underline-offset-8' : 'text-text-muted'}`;

  return (
    <header className="border-b border-border bg-bg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-3">
        <Link to="/" aria-label="Portfolio Roaster — home"
          className="flex min-h-11 items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text focus-visible:ring-offset-2 focus-visible:ring-offset-bg">
          <span className="font-heading text-base font-semibold leading-none">Portfolio Roaster</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className={linkClass}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button" onClick={toggleTheme} role="switch" aria-checked={theme === 'dark'}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border text-text transition hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text focus-visible:ring-offset-2 focus-visible:ring-offset-bg">
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>

          <div ref={menuRef} className="relative md:hidden">
            <button
              ref={buttonRef} type="button"
              aria-expanded={menuOpen} aria-haspopup="menu" aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex min-h-11 min-w-11 flex-col items-center justify-center gap-1 rounded border border-border text-text transition hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text focus-visible:ring-offset-2 focus-visible:ring-offset-bg">
              <span aria-hidden="true" className={`block h-0.5 w-5 bg-text transition-transform ${menuOpen ? 'translate-y-[6px] rotate-45' : ''}`} />
              <span aria-hidden="true" className={`block h-0.5 w-5 bg-text transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
              <span aria-hidden="true" className={`block h-0.5 w-5 bg-text transition-transform ${menuOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
            </button>
            {menuOpen ? (
              <nav id="mobile-nav-menu" aria-label="Mobile" role="menu"
                className="absolute right-0 top-[calc(100%+8px)] z-50 min-w-56 border border-border bg-bg p-2">
                <ul className="flex flex-col">
                  {NAV.map((item) => (
                    <li key={item.to} role="none">
                      <NavLink to={item.to} end={item.to === '/'} role="menuitem" className={({ isActive }) =>
                        `flex min-h-11 items-center px-3 py-2 text-sm font-medium transition hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text ${isActive ? 'text-text underline underline-offset-4' : 'text-text-muted'}`}>{item.label}</NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
