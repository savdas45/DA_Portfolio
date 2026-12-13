import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../../data/profile';

const NAV_ITEMS = [
  { to: '/projects', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="editorial-header">
      <nav className="editorial-wrap" aria-label="Primary Navigation">
        <div className="editorial-nav-inner">
          <Link to="/" className="editorial-brand" aria-label="SavdasMer Home">
            {profile.brandName}.
          </Link>

          <div className="d-none d-md-flex align-items-center editorial-nav-links">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `editorial-nav-link${isActive ? ' active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {profile.resumeAvailable && (
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn-vermilion editorial-nav-resume"
              >
                <span>Resume PDF</span>
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            className="mobile-menu-trigger d-md-none"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-editorial-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'} fs-5`} aria-hidden="true" />
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-editorial-nav" className="mobile-nav-panel d-md-none">
            <div className="d-flex flex-column gap-3">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `editorial-nav-link align-self-start${isActive ? ' active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {profile.resumeAvailable && (
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-btn-vermilion align-self-start"
                >
                  <span>Resume PDF</span>
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
