import { Award, BookOpen, Trophy } from 'lucide-react';
import { COLLEGE_INFO, FACULTY } from '../data/collegeData';
import { useReveal } from '../hooks/useReveal';

export default function FacultySection() {
  const [ref, inView] = useReveal();

  return (
    <section id="faculty" className="faculty-section">
      <div ref={ref} className={`wrap reveal ${inView ? 'in-view' : ''}`}>
        <span className="section-eyebrow">
          <Award size={15} />
          Learn From Experienced Faculty
        </span>
        <h2 className="section-title">Mentors Who Shape Rankers</h2>
        <div className="gold-bar" />
        <p className="section-lead">
          Founded by qualified Cost &amp; Management Accountants and academicians with
          over a decade of proven classroom excellence.
        </p>

        <div className="faculty-grid">
          {FACULTY.map((prof) => (
            <article key={prof.name} className="faculty-card">
              <img
                src={prof.photo}
                alt={prof.name}
                className="faculty-photo"
              />
              <div>
                <h3>{prof.name}</h3>
                <div className="faculty-qual">{prof.qualifications}</div>
                <div className="faculty-exp">{prof.experience}</div>
                <div
                  style={{
                    fontSize: '12.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--mute)',
                    marginBottom: '6px',
                  }}
                >
                  <BookOpen size={13} style={{ verticalAlign: 'text-bottom', marginRight: 5 }} />
                  Subjects Taught
                </div>
                <div className="tag-row">
                  {prof.subjects.map((subj) => (
                    <span key={subj} className="tag">
                      {subj}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="journey-box">
          <div>
            <h3
              style={{
                fontSize: '22px',
                color: 'var(--navy)',
                marginBottom: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Trophy size={20} color="var(--gold)" />
              The Journey of Marvel Academy (Est. 2014)
            </h3>
            <p style={{ margin: 0, color: 'var(--mute)', fontSize: '15px' }}>
              Marvel Academy was established in 2014 by{' '}
              <strong>Professor Bhuvan Vijay (CMA, M.Com, UGC NET)</strong> and{' '}
              <strong>Professor Raghu Ram (CMA, M.Com)</strong>, with a shared vision of
              providing quality education and creating successful careers in the fields of
              Commerce, Accounting and Finance — backed by hundreds of past success stories.
            </p>
          </div>

          <div className="journey-quote">
            <p>“{COLLEGE_INFO.taglineTelugu}”</p>
            <strong>{COLLEGE_INFO.taglineSub}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
