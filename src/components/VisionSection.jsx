import { CheckCircle2, Compass } from 'lucide-react';
import { VISION_PILLS } from '../data/collegeData';
import { useReveal } from '../hooks/useReveal';

export default function VisionSection() {
  const [ref, inView] = useReveal();

  return (
    <section id="vision" className="vision-section">
      <div ref={ref} className={`wrap vision-grid reveal ${inView ? 'in-view' : ''}`}>
        <div>
          <span className="section-eyebrow">
            <Compass size={15} />
            Our Vision
          </span>
          <h2 className="section-title">Stress-Free Learning, Career-Ready Minds</h2>
          <div className="gold-bar" />
          <p className="section-lead">
            Marvel College of Commerce &amp; Finance is set up by a team of qualified and
            experienced academicians to create future-ready finance professionals. We focus
            on the holistic development of students through a stress-free education system.
          </p>

          <div className="pill-list">
            {VISION_PILLS.map((pill) => (
              <div key={pill} className="pill-card">
                <CheckCircle2 size={18} color="var(--gold)" style={{ flexShrink: 0 }} />
                <span>{pill}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="campus-showcase campus-showcase-photo-only">
          <div className="campus-showcase-inner">
            <div className="campus-photo-frame" style={{ marginBottom: 0 }}>
              <img
                src="/images/marvel-building.jpg"
                alt="Marvel College of Commerce - Seetharam Nilayam, Visakhapatnam"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
