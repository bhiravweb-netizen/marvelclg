import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { COLLEGE_INFO, COURSES } from '../data/collegeData';

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid footer-grid-3">
            {/* Brand & Address */}
            <div className="footer-brand">
              <img
                src="/images/logo.png"
                alt="Marvel College Logo"
                className="footer-logo"
              />
              <p className="footer-tagline">
                {COLLEGE_INFO.fullTitle} • {COLLEGE_INFO.subtitle}
              </p>
              <div className="footer-address">
                <MapPin size={16} color="var(--gold2)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{COLLEGE_INFO.address}</span>
              </div>
            </div>

            {/* Courses */}
            <div className="footer-col">
              <h4>Courses</h4>
              <div className="footer-link-list">
                <Link to="/courses">All Courses Overview</Link>
                {COURSES.map((c) => (
                  <Link key={c.slug} to={`/courses/${c.slug}`}>
                    {c.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Numbers */}
            <div className="footer-col">
              <h4>Admissions &amp; Contact</h4>
              <div className="footer-phones">
                {COLLEGE_INFO.phones.map((phone) => (
                  <a key={phone} href={`tel:+91${phone}`} className="footer-phone-pill">
                    <Phone size={15} />
                    <span>+91 {phone}</span>
                  </a>
                ))}
              </div>
              <a
                href={`https://wa.me/91${COLLEGE_INFO.phones[0]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-wa-btn"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Admissions</span>
              </a>
            </div>
          </div>

          {/* All Quick Links in One Line */}
          <nav className="footer-quick-bar" aria-label="Footer Quick Links">
            <Link to="/">Home</Link>
            <Link to="/vision">Vision</Link>
            <Link to="/why-marvel">Why Marvel</Link>
            <Link to="/faculty">Faculty</Link>
            <Link to="/results">Results</Link>
            <Link to="/blogs">Blogs</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} {COLLEGE_INFO.name}, Visakhapatnam (Est.{' '}
              {COLLEGE_INFO.established}). All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <a
        href={`https://wa.me/91${COLLEGE_INFO.phones[0]}`}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-fab"
        aria-label="Chat with Marvel College on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </>
  );
}
