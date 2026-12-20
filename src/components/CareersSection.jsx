import {
  Briefcase,
  Building,
  Calculator,
  Landmark,
  Rocket,
  TrendingUp,
} from 'lucide-react';
import { CAREERS } from '../data/collegeData';
import { useReveal } from '../hooks/useReveal';

const ICONS = [Calculator, TrendingUp, Building, Landmark, Rocket, Briefcase];

export default function CareersSection() {
  const [ref, inView] = useReveal();

  return (
    <section id="careers" className="careers-section">
      <div ref={ref} className={`wrap reveal ${inView ? 'in-view' : ''}`}>
        <span className="section-eyebrow">
          <Briefcase size={15} />
          Career Opportunities
        </span>
        <h2 className="section-title">Careers in Commerce &amp; Finance</h2>
        <div className="gold-bar" />
        <p className="section-lead">
          Build a prestigious, high-growth career across India and global financial hubs.
        </p>

        <div className="careers-grid">
          {CAREERS.map((career, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div key={career.title} className="career-card">
                <div className="career-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <h3>{career.title}</h3>
                  <p>{career.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {[...CAREERS, ...CAREERS].map((item, idx) => (
              <span key={`${item.title}-${idx}`} className="marquee-pill">
                ✦ {item.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
