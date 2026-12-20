import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({
  title,
  subtitle,
  breadcrumb,
  bgImage = '/images/hero-bg.jpg',
  children,
}) {
  return (
    <header
      className="page-hero"
      style={{
        backgroundImage: `linear-gradient(120deg, rgba(3, 13, 36, 0.9) 0%, rgba(10, 42, 107, 0.76) 55%, rgba(5, 22, 59, 0.88) 100%), url('${bgImage}')`,
      }}
    >
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {breadcrumb && (
            <>
              <ChevronRight size={14} />
              <span>{breadcrumb}</span>
            </>
          )}
        </nav>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
    </header>
  );
}
