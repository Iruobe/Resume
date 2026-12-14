import React, { createContext, useContext, useEffect, useState } from 'react';
import { PROFILE } from './data';
import { Icon, GitHubIcon, LinkedInIcon } from './Icons';

/* ═══════════════════════════════════════════════════════════════════
   TINY ROUTER — path-based pages without an extra dependency.
   The host already serves index.html for every path (that's how
   /plant-it works), so /about, /projects and /contact work too.
   ═══════════════════════════════════════════════════════════════════ */
const RouterContext = createContext({ path: '/', navigate: () => {} });

export function RouterProvider({ children }) {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to) => {
    if (to === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', to);
    setPath(to);
    window.scrollTo(0, 0);
  };

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter();
  const handleClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onClick) onClick(e);
    navigate(to);
  };
  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   THEME TOGGLE — the initial theme is set in public/index.html
   before React loads, so there's no flash of the wrong theme.
   ═══════════════════════════════════════════════════════════════════ */
function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'light'
  );

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {
      /* storage unavailable: theme still changes for this visit */
    }
    setTheme(next);
  };

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════════════════════ */
export const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar" aria-label="Primary">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={() => setOpen(false)}>
          {PROFILE.name} <span className="navbar-brand-sub">| Portfolio</span>
        </Link>

        <div className="navbar-links">
          {NAV_ITEMS.map((item, i) => (
            <React.Fragment key={item.to}>
              <Link
                to={item.to}
                className={`nav-link ${path === item.to ? 'active' : ''}`}
                aria-current={path === item.to ? 'page' : undefined}
              >
                {item.label}
              </Link>
              {i < NAV_ITEMS.length - 1 && <span className="nav-sep" aria-hidden="true">|</span>}
            </React.Fragment>
          ))}
          <span className="nav-sep" aria-hidden="true">|</span>
          <ThemeToggle />
        </div>

        <div className="navbar-mobile">
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <Icon name={open ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`mobile-link ${path === item.to ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════════════ */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <h2 className="footer-heading">Portfolio</h2>
          <p className="footer-text">
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Quick links</h2>
          <nav aria-label="Footer" className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/plant-it">Plant IT privacy policy</Link>
          </nav>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Connect</h2>
          <div className="footer-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon size={20} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={20} />
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email">
              <Icon name="mail" size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="main">
        {children}
      </main>
      <Footer />
    </>
  );
}
