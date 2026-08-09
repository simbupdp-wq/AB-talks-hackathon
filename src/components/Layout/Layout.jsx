import { Link, useLocation } from 'react-router-dom';
import logoImg from '../../assets/logo-abtalks.png';
import './Layout.css';

/**
 * Layout — shared page shell.
 * Wraps every page with a logo header and a bottom navigation bar.
 *
 * Bottom nav destinations:
 *   Home        → /
 *   Dashboard   → /dashboard
 *   Challenge   → /day/12
 */
function Layout({ children }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="layout">
      {/* ---- Header: logo only ---- */}
      <header className="layout-header">
        <Link to="/" className="layout-logo" aria-label="ABTalks Home">
          <img src={logoImg} alt="ABTalks Logo" className="layout-logo-img" />
        </Link>
      </header>

      {/* ---- Main content ---- */}
      <main className="layout-main">
        {children}
      </main>

      {/* ---- Bottom Navigation ---- */}
      <nav className="layout-bottom-nav" aria-label="Main navigation">
        <Link
          to="/"
          className={`layout-nav-item${isActive('/') ? ' active' : ''}`}
          aria-label="Home"
          aria-current={isActive('/') ? 'page' : undefined}
        >
          <span className="layout-nav-icon" aria-hidden="true">
            {/* Home icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
              <path d="M9 21V12h6v9"/>
            </svg>
          </span>
          <span className="layout-nav-label">Home</span>
        </Link>

        <Link
          to="/dashboard"
          className={`layout-nav-item${isActive('/dashboard') ? ' active' : ''}`}
          aria-label="Dashboard"
          aria-current={isActive('/dashboard') ? 'page' : undefined}
        >
          <span className="layout-nav-icon" aria-hidden="true">
            {/* Dashboard/grid icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/>
              <rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
          </span>
          <span className="layout-nav-label">Dashboard</span>
        </Link>

        <Link
          to="/day/12"
          className={`layout-nav-item${location.pathname.startsWith('/day/') ? ' active' : ''}`}
          aria-label="Today's Challenge"
          aria-current={location.pathname.startsWith('/day/') ? 'page' : undefined}
        >
          <span className="layout-nav-icon" aria-hidden="true">
            {/* Challenge/target icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9"/>
              <circle cx="12" cy="12" r="4"/>
              <line x1="12" y1="3" x2="12" y2="1"/>
              <line x1="12" y1="23" x2="12" y2="21"/>
              <line x1="3" y1="12" x2="1" y2="12"/>
              <line x1="23" y1="12" x2="21" y2="12"/>
            </svg>
          </span>
          <span className="layout-nav-label">Challenge</span>
        </Link>
      </nav>
    </div>
  );
}

export default Layout;
