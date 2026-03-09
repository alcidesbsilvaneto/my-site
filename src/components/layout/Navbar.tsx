import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/entertainment', label: 'Entertainment' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-dracula-line/40 bg-dracula-bg/90 backdrop-blur-md">
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <NavLink
          to="/"
          className="font-mono text-sm text-dracula-fg/70 hover:text-dracula-fg transition-colors group"
        >
          <span className="text-dracula-purple group-hover:text-dracula-pink transition-colors">~/</span>alcides
        </NavLink>

        {/* Desktop */}
        <ul className="hidden sm:flex items-center gap-6">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `text-sm transition-colors ${
                    isActive
                      ? 'text-dracula-purple'
                      : 'text-dracula-comment hover:text-dracula-fg'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden text-dracula-comment hover:text-dracula-fg transition-colors p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1">
            <span className={`h-px bg-current transition-all ${open ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`h-px bg-current transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`h-px bg-current transition-all ${open ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="sm:hidden border-t border-dracula-line/40 bg-dracula-bg">
          <ul className="flex flex-col px-6 py-4 gap-4">
            {links.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `text-sm transition-colors ${
                      isActive ? 'text-dracula-purple' : 'text-dracula-comment'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
