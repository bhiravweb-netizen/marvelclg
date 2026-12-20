import { FACULTY } from '../data/collegeData';
import PageHero from '../components/PageHero';
import FacultySection from '../components/FacultySection';
import ContactSection from '../components/ContactSection';

export default function FacultyPage() {
  return (
    <>
      <PageHero
        title="Experienced Faculty"
        subtitle="Learn from Prof. Bhuvan Vijay Sir (16+ yrs) and Prof. Raghu Ram Sir (13+ yrs), founders of Marvel Academy (Est. 2014)."
        breadcrumb="Faculty"
        bgImage="/images/hero-bg-2.jpg"
      />
      <main>
        <FacultySection />
        <section style={{ paddingTop: 0, paddingBottom: 0 }}>
          <div className="wrap">
            <h2 className="section-title">Teaching Philosophy &amp; Mentorship</h2>
            <div className="gold-bar in-view" />
            <div className="faculty-grid" style={{ marginTop: '24px' }}>
              {FACULTY.map((prof) => (
                <div key={prof.name} className="detail-card" style={{ marginBottom: 0 }}>
                  <h3>{prof.name}</h3>
                  <div className="faculty-qual">{prof.qualifications}</div>
                  <p style={{ color: 'var(--mute)', fontSize: '14.5px', margin: '10px 0 0' }}>
                    {prof.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <ContactSection />
      </main>
    </>
  );
}
