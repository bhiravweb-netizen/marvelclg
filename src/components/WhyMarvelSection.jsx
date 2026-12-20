import { BookOpenCheck, Building2, Shield, Sparkles } from 'lucide-react';
import { WHY_FEATURES } from '../data/collegeData';
import { useReveal } from '../hooks/useReveal';

const CARD_ICONS = [BookOpenCheck, Building2, Sparkles];

export default function WhyMarvelSection() {
  const [ref, inView] = useReveal();

  return (
    <section id="why" className="why-section">
      <div ref={ref} className={`wrap reveal ${inView ? 'in-view' : ''}`}>
        <span className="section-eyebrow">
          <Shield size={15} />
          The Marvel Advantage
        </span>
        <h2 className="section-title">Why Students &amp; Parents Choose Marvel</h2>
        <div className="gold-bar" />
        <p className="section-lead">
          Every detail of our campus, pedagogy, and student life is engineered to build
          confidence, discipline, and top examination results.
        </p>

        <div className="why-grid">
          {WHY_FEATURES.map((group, idx) => {
            const Icon = CARD_ICONS[idx % CARD_ICONS.length];
            return (
              <div key={group.title} className="why-card">
                <div className="why-card-head">
                  <div className="why-card-icon">
                    <Icon size={21} />
                  </div>
                  <h3>{group.title}</h3>
                </div>
                <ul>
                  {group.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
