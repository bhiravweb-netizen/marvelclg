import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { COURSES } from '../data/collegeData';

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40 || pathname !== '/');
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setCoursesOpen(false);
  }, [pathname]);

  return (
    <>
      <nav className={`nav ${solid ? 'solid' : ''}`} aria-label="Primary Navigation">
        <Link to="/" className="nav-brand">
          <img src="/images/logo.png" alt="Marvel College" />
        </Link>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <div className="mobile-drawer-head">
            <span className="mobile-drawer-title">Menu</span>
            <button
              type="button"
              className="mobile-close-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
          </div>

          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/vision">Vision</NavLink>

          <div className={`nav-dropdown-wrap ${coursesOpen ? 'mobile-open' : ''}`}>
            <div className="nav-dropdown-trigger">
              <NavLink to="/courses">Courses</NavLink>
              <button
                type="button"
                className="dropdown-chevron-btn"
                onClick={() => setCoursesOpen((prev) => !prev)}
                aria-label="Toggle courses submenu"
                aria-expanded={coursesOpen}
              >
                <ChevronDown
                  size={16}
                  style={{
                    transform: coursesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>
            </div>

            <div className="nav-dropdown">
              <NavLink to="/courses" end>
                All Courses Overview
              </NavLink>
              {COURSES.map((c) => (
                <NavLink key={c.slug} to={`/courses/${c.slug}`}>
                  {c.shortTitle}
                </NavLink>
              ))}
            </div>
          </div>

          <NavLink to="/why-marvel">Why Marvel</NavLink>
          <NavLink to="/faculty">Faculty</NavLink>
          <NavLink to="/results">Results</NavLink>
          <NavLink to="/blogs">Blogs</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/careers">Careers</NavLink>

          <Link
            to="/contact"
            className="btn btn-gold nav-contact-cta"
          >
            Contact Us
          </Link>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className="nav-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
