import { Link, NavLink, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  Phone,
  Send,
} from 'lucide-react';
import { COLLEGE_INFO, COURSES } from '../data/collegeData';
import PageHero from '../components/PageHero';
import SeoHead from '../components/SeoHead';

export default function CourseDetailPage() {
  const { slug } = useParams();
  const course = COURSES.find((c) => c.slug === slug);

  if (!course) {
    return (
      <>
        <SeoHead title="Course Not Found" path={`/courses/${slug}`} />
        <PageHero
          title="Course Not Found"
          subtitle="Please choose one of our Commerce & Finance programmes below."
          breadcrumb="Courses"
        />
        <main>
          <section>
            <div className="wrap">
              <div className="course-nav-pills">
                {COURSES.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/courses/${c.slug}`}
                    className="btn btn-gold"
                    style={{ padding: '10px 20px', fontSize: '14px' }}
                  >
                    {c.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={course.title}
        description={course.description}
        path={`/courses/${course.slug}`}
      />
      <PageHero
        title={course.title}
        subtitle={course.tagline}
        breadcrumb={`Courses / ${course.shortTitle}`}
        bgImage="/images/page-bg-library.jpg"
      >
        <div className="course-nav-pills" aria-label="Switch Course Page">
          {COURSES.map((c) => (
            <NavLink
              key={c.slug}
              to={`/courses/${c.slug}`}
              className={({ isActive }) =>
                `course-nav-pill ${isActive ? 'active' : ''}`
              }
            >
              {c.shortTitle}
            </NavLink>
          ))}
        </div>
      </PageHero>

      <main>
        <section>
          <div className="wrap detail-grid">
            <div>
              <div className="detail-card">
                <span className="section-eyebrow">
                  <GraduationCap size={15} />
                  {course.badge}
                </span>
                <h2>Programme Overview</h2>
                <p style={{ color: 'var(--mute)', margin: 0 }}>{course.description}</p>
              </div>

              <div className="detail-card">
                <h3>Available Tracks &amp; Levels</h3>
                {course.tracks.map((track) => (
                  <div key={track.name} className="track-item">
                    <h4>{track.name}</h4>
                    <p style={{ margin: 0, color: 'var(--mute)', fontSize: '14.5px' }}>
                      {track.details}
                    </p>
                  </div>
                ))}
              </div>

              <div className="detail-card">
                <h3>Core Subjects &amp; Coverage</h3>
                <div className="subject-grid">
                  {course.subjects.map((subject) => (
                    <div key={subject} className="subject-pill">
                      <BookOpen size={17} color="var(--gold)" style={{ flexShrink: 0 }} />
                      <span>{subject}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-card">
                <h3>Why Study {course.shortTitle} at Marvel?</h3>
                <ul className="course-list" style={{ marginBottom: 0 }}>
                  {course.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="sidebar-sticky">
              <div className="detail-card" style={{ borderTop: '5px solid var(--gold)' }}>
                <h3>Quick Facts</h3>
                <div style={{ display: 'grid', gap: '14px', marginBottom: '22px' }}>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <CheckCircle2
                      size={18}
                      color="var(--gold)"
                      style={{ flexShrink: 0, marginTop: 3 }}
                    />
                    <div>
                      <strong style={{ display: 'block', fontSize: '13.5px' }}>
                        Eligibility
                      </strong>
                      <span style={{ fontSize: '14px', color: 'var(--mute)' }}>
                        {course.eligibility}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <CalendarClock
                      size={18}
                      color="var(--gold)"
                      style={{ flexShrink: 0, marginTop: 3 }}
                    />
                    <div>
                      <strong style={{ display: 'block', fontSize: '13.5px' }}>
                        Duration / Levels
                      </strong>
                      <span style={{ fontSize: '14px', color: 'var(--mute)' }}>
                        {course.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/contact"
                  state={{ course: course.title }}
                  className="btn btn-gold"
                  style={{ width: '100%', marginBottom: '12px' }}
                >
                  <Send size={16} />
                  <span>Apply / Enquire Now</span>
                </Link>

                <a
                  href={`tel:+91${COLLEGE_INFO.phones[0]}`}
                  className="btn"
                  style={{
                    width: '100%',
                    border: '1.5px solid var(--card-border)',
                    color: 'var(--text)',
                  }}
                >
                  <Phone size={16} />
                  <span>Call {COLLEGE_INFO.phones[0]}</span>
                </a>
              </div>

              <div
                className="detail-card"
                style={{
                  background: 'linear-gradient(135deg, var(--navy), var(--deep))',
                  color: '#fff',
                }}
              >
                <h3 style={{ color: 'var(--gold2)' }}>Results &amp; Scholarships</h3>
                <p style={{ fontSize: '14px', color: '#d6e0ff', marginBottom: '16px' }}>
                  Explore our CA/CMA rankers and low-fee B.Com / BBA degree opportunities
                  for eligible students.
                </p>
                <Link
                  to="/results"
                  style={{
                    color: 'var(--gold2)',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '14px',
                  }}
                >
                  <span>View Our Results</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}
