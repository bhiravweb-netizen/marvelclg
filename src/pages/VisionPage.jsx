import { Building2, Compass, Target } from 'lucide-react';
import { VISION_DETAILS } from '../data/collegeData';
import PageHero from '../components/PageHero';
import VisionSection from '../components/VisionSection';
import StatsBar from '../components/StatsBar';

export default function VisionPage() {
  return (
    <>
      <PageHero
        title="Our Vision, Mission & Campus"
        subtitle="Creating future-ready finance professionals through a stress-free education system in Visakhapatnam."
        breadcrumb="Vision"
        bgImage="/images/hero-bg-3.jpg"
      />
      <main>
        <VisionSection />

        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <span className="section-eyebrow">
              <Target size={15} />
              Our Mission &amp; Philosophy
            </span>
            <h2 className="section-title">How We Build Finance Leaders</h2>
            <div className="gold-bar in-view" />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '22px',
                marginTop: '24px',
              }}
            >
              {VISION_DETAILS.mission.map((item) => (
                <article key={item.title} className="detail-card" style={{ marginBottom: 0 }}>
                  <h3 style={{ fontSize: '20px' }}>{item.title}</h3>
                  <p style={{ margin: 0, color: 'var(--mute)', fontSize: '14.5px' }}>
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>

            <div className="detail-card" style={{ marginTop: '30px' }}>
              <span className="section-eyebrow">
                <Building2 size={15} />
                Infrastructure &amp; Facilities
              </span>
              <h3>Campus Highlights</h3>
              <div className="subject-grid">
                {VISION_DETAILS.campusSpecs.map((spec) => (
                  <div key={spec.label} className="track-item" style={{ marginBottom: 0 }}>
                    <h4>{spec.label}</h4>
                    <p style={{ margin: 0, color: 'var(--mute)', fontSize: '14.5px' }}>
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div style={{ paddingTop: '20px', paddingBottom: '60px' }}>
          <StatsBar />
        </div>
      </main>
    </>
  );
}
