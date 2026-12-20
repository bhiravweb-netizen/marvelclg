import { CAREERS } from '../data/collegeData';
import PageHero from '../components/PageHero';
import CareersSection from '../components/CareersSection';
import CoursesSection from '../components/CoursesSection';

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Career Opportunities"
        subtitle="Unlock high-growth careers in Chartered Accountancy, Cost Management, Corporate Finance, Banking, and Entrepreneurship."
        breadcrumb="Careers"
        bgImage="/images/page-bg-finance.jpg"
      />
      <main>
        <CareersSection />
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 className="section-title">Step-by-Step Career Pathways</h2>
            <div className="gold-bar in-view" />
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '20px',
                marginTop: '24px',
              }}
            >
              {CAREERS.map((c) => (
                <div key={c.title} className="track-item" style={{ marginBottom: 0 }}>
                  <h4>{c.title}</h4>
                  <p style={{ margin: '0 0 8px', color: 'var(--mute)', fontSize: '14px' }}>
                    {c.desc}
                  </p>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--gold)' }}>
                    Pathway: {c.pathway}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <CoursesSection />
      </main>
    </>
  );
}
