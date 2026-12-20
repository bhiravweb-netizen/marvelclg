import { ClipboardCheck, Compass, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero';
import WhyMarvelSection from '../components/WhyMarvelSection';
import ContactSection from '../components/ContactSection';

const PILLARS = [
  {
    icon: ClipboardCheck,
    title: 'Weekly Assessments & Performance Analysis',
    desc: 'Every student’s progress is tracked through regular topic tests, cumulative mock exams, and structured parent-faculty feedback.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Campus & Separate Own Hostels',
    desc: '24/7 CCTV surveillance, disciplined study hours, and separate own hostel accommodation for boys and girls.',
  },
  {
    icon: Compass,
    title: 'Extra-Curriculars & Industry Exposure',
    desc: 'Industrial trips, guest lectures by CAs & CMAs, entrepreneurship awareness, beach & outdoor activities, sports, trekking, and annual college fests.',
  },
];

export default function WhyMarvelPage() {
  return (
    <>
      <PageHero
        title="Why Marvel College?"
        subtitle="Concept-oriented teaching, secure campus, separate hostels, and holistic student development."
        breadcrumb="Why Marvel"
        bgImage="/images/hero-bg-2.jpg"
      />
      <main>
        <WhyMarvelSection />
        <section style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <h2 className="section-title">What Sets Us Apart</h2>
            <div className="gold-bar in-view" />
            <div className="courses-grid" style={{ marginTop: '24px' }}>
              {PILLARS.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.title} className="course-card">
                    <div className="course-icon">
                      <Icon size={24} />
                    </div>
                    <h3 style={{ fontSize: '20px' }}>{p.title}</h3>
                    <p style={{ margin: 0, color: 'var(--mute)', fontSize: '14.5px' }}>
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        <ContactSection />
      </main>
    </>
  );
}
