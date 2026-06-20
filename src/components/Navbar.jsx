import React, { useState, useEffect } from 'react'

const NAV_LINKS = [
  { id: 'home',     label: 'Home' },
  { id: 'about',    label: 'About' },
  { id: 'skills',   label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume',   label: 'Resume' },
  { id: 'contact',  label: 'Contact' },
]

export default function Navbar({ activePage, onNavClick, isLoggedIn, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (id) => {
    onNavClick(id)
    setMenuOpen(false)
  }

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="navbar__inner container">
          <button className="navbar__logo" onClick={() => handleClick('home')}>
            <span className="logo-bracket">&lt;</span>
            <span className="logo-name">Ganga</span>
            <span className="logo-dot">.</span>
            <span className="logo-suffix">dev</span>
            <span className="logo-bracket">/&gt;</span>
          </button>

          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>

          <ul className="navbar__links">
            {NAV_LINKS.map(link => (
              <li key={link.id}>
                <button
                  className={`nav-link${activePage === link.id ? ' nav-link--active' : ''}`}
                  onClick={() => handleClick(link.id)}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                className={`nav-link nav-link--admin${activePage === 'admin' ? ' nav-link--active' : ''}`}
                onClick={() => handleClick('admin')}
              >
                {isLoggedIn ? '⚡ Dashboard' : '🔒 Admin'}
              </button>
            </li>
          </ul>

          <button
            className={`navbar__hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-menu${menuOpen ? ' mobile-menu--open' : ''}`}>
        <div className="mobile-menu__overlay" onClick={() => setMenuOpen(false)} />
        <div className="mobile-menu__drawer">
          <div className="mobile-menu__logo">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-name">Alex</span>
            <span className="logo-dot">.</span>
            <span className="logo-suffix">dev</span>
            <span className="logo-bracket">/&gt;</span>
          </div>
          <button
            className="theme-toggle theme-toggle--mobile"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <ul className="mobile-menu__links">
            {NAV_LINKS.map(link => (
              <li key={link.id}>
                <button
                  className={`mobile-nav-link${activePage === link.id ? ' mobile-nav-link--active' : ''}`}
                  onClick={() => handleClick(link.id)}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                className={`mobile-nav-link mobile-nav-link--admin${activePage === 'admin' ? ' mobile-nav-link--active' : ''}`}
                onClick={() => handleClick('admin')}
              >
                {isLoggedIn ? '⚡ Dashboard' : '🔒 Admin'}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: var(--nav-height);
          z-index: 1000;
          transition: var(--transition);
          border-bottom: 1px solid transparent;
        }
        .navbar--scrolled {
          background: var(--nav-bg);
          backdrop-filter: blur(20px);
          border-bottom-color: var(--border);
        }
        .navbar__inner {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .navbar__logo {
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-mono);
          font-size: 1.15rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 1px;
          transition: var(--transition);
        }
        .navbar__logo:hover { transform: scale(1.04); }
        .theme-toggle {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid var(--border);
          background: var(--bg-card);
          color: var(--text-primary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
          font-size: 1rem;
        }
        .theme-toggle:hover {
          color: var(--accent);
          background: var(--accent-glow2);
          transform: translateY(-1px);
        }
        .theme-toggle--mobile {
          width: 100%;
          border-radius: var(--radius-sm);
          font-size: 1rem;
          justify-content: flex-start;
          padding: 12px 14px;
        }
        .logo-bracket { color: var(--accent); }
        .logo-name { color: var(--text-primary); }
        .logo-dot { color: var(--accent); }
        .logo-suffix { color: var(--text-secondary); }
        .navbar__links {
          list-style: none;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .nav-link {
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-main);
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-secondary);
          padding: 8px 14px;
          border-radius: var(--radius-sm);
          transition: var(--transition);
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 4px; left: 50%;
          transform: translateX(-50%) scaleX(0);
          width: 18px; height: 2px;
          background: var(--accent);
          border-radius: 1px;
          transition: var(--transition);
        }
        .nav-link:hover { color: var(--text-primary); }
        .nav-link:hover::after { transform: translateX(-50%) scaleX(1); }
        .nav-link--active { color: var(--accent) !important; }
        .nav-link--active::after { transform: translateX(-50%) scaleX(1); }
        .nav-link--admin {
          color: var(--accent);
          border: 1px solid var(--border);
          background: var(--accent-glow2);
        }
        .nav-link--admin:hover { background: var(--accent-glow); }
        .navbar__hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
        }
        .navbar__hamburger span {
          display: block;
          width: 22px; height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: var(--transition);
          transform-origin: center;
        }
        .navbar__hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .navbar__hamburger.open span:nth-child(2) { opacity: 0; }
        .navbar__hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* Mobile */
        .mobile-menu { display: none; }
        .mobile-menu--open { display: block; }
        .mobile-menu__overlay {
          position: fixed; inset: 0;
          background: var(--bg-overlay);
          z-index: 1001;
          backdrop-filter: blur(4px);
        }
        .mobile-menu__drawer {
          position: fixed;
          top: 0; right: 0;
          width: 280px; height: 100vh;
          background: var(--bg-card);
          border-left: 1px solid var(--border);
          z-index: 1002;
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          gap: 32px;
          animation: slideInRight 0.3s ease;
        }
        .mobile-menu__logo {
          font-family: var(--font-mono);
          font-size: 1.1rem;
          display: flex;
          gap: 1px;
        }
        .mobile-menu__links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .mobile-nav-link {
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-main);
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-secondary);
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          transition: var(--transition);
          width: 100%;
          text-align: left;
        }
        .mobile-nav-link:hover { color: var(--accent); background: var(--accent-glow2); }
        .mobile-nav-link--active { color: var(--accent); background: var(--accent-glow2); }
        .mobile-nav-link--admin { color: var(--accent); }

        @media (max-width: 768px) {
          .navbar__links { display: none; }
          .navbar__hamburger { display: flex; }
        }
      `}</style>
    </>
  )
}