import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { href: '#work', id: 'work', label: 'Work' },
  { href: '#how', id: 'how', label: 'Process' },
  { href: '#compare', id: 'compare', label: 'Compare' },
  { href: '#notes', id: 'notes', label: 'Notes' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
  { href: '#talk', id: 'talk', label: 'Contact' },
];

export default function Navbar({
  scrolled,
  activeSection,
  theme,
  onToggleTheme,
  accent,
  onWashAccent,
  onOpenChat,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`nav${scrolled ? ' sc' : ''}`} id="nav">
      <div className="wrap">
        <a className="brand" href="#top">
          Oddbird
        </a>
        <nav
          className={`links${menuOpen ? ' open' : ''}`}
          id="links"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={activeSection === link.id ? 'true' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="ctl">
          <div className="dots" role="group" aria-label="Ink color">
            <button
              type="button"
              className="dot"
              data-accent="ember"
              style={{ background: '#d8500c' }}
              aria-label="Ember ink"
              aria-pressed={accent === 'ember'}
              onClick={(e) => onWashAccent('ember', e.currentTarget)}
            />
            <button
              type="button"
              className="dot"
              data-accent="lime"
              style={{ background: '#a8d419' }}
              aria-label="Lime ink"
              aria-pressed={accent === 'lime'}
              onClick={(e) => onWashAccent('lime', e.currentTarget)}
            />
          </div>
          <button type="button" className="btn pri sm" onClick={onOpenChat}>
            Ask Odd
          </button>
          <button
            type="button"
            className="ib"
            id="themeBtn"
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            onClick={onToggleTheme}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>
          <button
            type="button"
            className="ib menu"
            id="menuBtn"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="links"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
