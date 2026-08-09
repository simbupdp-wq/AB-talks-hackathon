import { Link, useLocation } from 'react-router-dom';
import logoImg from '../../assets/logo-abtalks.png';
import './Layout.css';

/**
 * Layout — shared page shell.
 * Wraps every page with a consistent header, nav, and footer.
 * 
 * Usage:
 *   <Layout>
 *     <YourPageContent />
 *   </Layout>
 */
function Layout({ children }) {
  const location = useLocation();

  // Helper to check if a nav link is active
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className="layout">
      <header className="layout-header">
        <Link to="/" className="layout-logo" aria-label="ABTalks Home">
          <img src={logoImg} alt="ABTalks Logo" className="layout-logo-img" />
        </Link>
        <nav className="layout-nav">
          <Link to="/" className={isActive('/')}>Home</Link>
          <Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link>
        </nav>
      </header>

      <main className="layout-main">
        {children}
      </main>

      <footer className="layout-footer">
        ABTalks © 2026 — 60-Day Coding Challenge for Indian Students
      </footer>
    </div>
  );
}

export default Layout;
