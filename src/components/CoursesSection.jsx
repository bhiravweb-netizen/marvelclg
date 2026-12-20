import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { COURSES } from '../data/collegeData';
import { useReveal } from '../hooks/useReveal';

const FILTERS = ['All', 'Intermediate', 'Professional', 'Degree & PG'];

const ICON_MAP = {
  intermediate: BookOpen,
  ca: Award,
  cma: Briefcase,
  degree: GraduationCap,
};

export default function CoursesSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [ref, inView] = useReveal();

  const visibleCourses =
    activeFilter === 'All'
      ? COURSES
      : COURSES.filter((c) => c.category === activeFilter);

  const isSingle = visibleCourses.length === 1;

  return (
    <section id="courses" className="courses-section">
      <div ref={ref} className={`wrap reveal ${inView ? 'in-view' : ''}`}>
        <span className="section-eyebrow">
          <GraduationCap size={15} />
          Courses Offered
        </span>
        <h2 className="section-title">Pathways to Financial Mastery</h2>
        <div className="gold-bar" />
        <p className="section-lead">
          Select any course below to open its dedicated programme page with full syllabus,
          eligibility, tracks, and scholarship details.
        </p>

        <div className="filter-tabs" role="tablist" aria-label="Course Categories">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="courses-grid-2col">
          {visibleCourses.map((course) => {
            const Icon = ICON_MAP[course.slug] || Briefcase;
            return (
              <article key={course.slug} className="course-card">
                <div className="course-icon">
                  <Icon size={24} />
                </div>
                <h3>{course.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--mute)', margin: '0 0 12px' }}>
                  {course.description}
                </p>
                <ul className="course-list">
                  {course.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link
                  to={`/courses/${course.slug}`}
                  className="btn btn-gold"
                  style={{ width: '100%', padding: '11px 20px', fontSize: '14px' }}
                >
                  <span>View Course Page</span>
                  <ArrowRight size={16} />
                </Link>
              </article>
            );
          })}

          {isSingle && (
            <div
              className="course-spotlight-panel"
              style={{
                backgroundImage:
                  "linear-gradient(145deg, rgba(4, 18, 47, 0.9), rgba(10, 42, 107, 0.78)), url('/images/hero-bg-3.jpg')",
              }}
            >
              <img
                src="/images/crest.png"
                alt=""
                aria-hidden="true"
                className="spotlight-crest"
              />
              <span className="bento-pill" style={{ width: 'fit-content' }}>
                <Sparkles size={14} />
                {visibleCourses[0].badge}
              </span>
              <h3>{visibleCourses[0].shortTitle} at Marvel</h3>
              <p>{visibleCourses[0].tagline}</p>
              <ul className="spotlight-highlights">
                {visibleCourses[0].highlights.slice(0, 3).map((hl) => (
                  <li key={hl}>✦ {hl}</li>
                ))}
              </ul>
              <Link
                to="/contact"
                state={{ course: visibleCourses[0].title }}
                className="btn btn-gold"
                style={{ width: 'fit-content', marginTop: 'auto' }}
              >
                <span>Enquire for Admission</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>

        <div className="scholarship-banner">
          <div>
            <h4>
              <Sparkles size={18} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              More Opportunities for CA / CMA Students
            </h4>
            <p>
              Regular <strong>B.Com</strong> and <strong>BBA</strong> degree programmes are
              offered to CA/CMA students at a very low fee, along with scholarships for
              eligible students.
            </p>
          </div>
          <Link to="/courses/degree" className="btn btn-gold">
            Explore Degree &amp; Scholarships
          </Link>
        </div>
      </div>
    </section>
  );
}
