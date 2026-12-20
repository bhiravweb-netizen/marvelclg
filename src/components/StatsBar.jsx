import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  Building2,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { COLLEGE_INFO } from '../data/collegeData';
import { useReveal } from '../hooks/useReveal';

function useCountUp(target, active, duration = 1200) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = null;
    let frame;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, active, duration]);

  return val;
}

const STREAM_CHIPS = [
  { label: 'MEC', to: '/courses/intermediate' },
  { label: 'CEC', to: '/courses/intermediate' },
  { label: 'CA', to: '/courses/ca' },
  { label: 'CMA', to: '/courses/cma' },
  { label: 'B.Com / BBA', to: '/courses/degree' },
  { label: 'M.Com / MBA', to: '/courses/degree' },
];

export default function StatsBar() {
  const [ref, inView] = useReveal(0.12);
  const yearsExp = useCountUp(16, inView, 1000);
  const alumniCount = useCountUp(500, inView, 1300);

  return (
    <section id="stats" className="bento-section" aria-label="Academic Heritage">
      <div ref={ref} className={`wrap reveal ${inView ? 'in-view' : ''}`}>
        <div className="bento-grid">
          {/* Tall Hero Bento Card */}
          <div className="bento-card bento-heritage">
            <img
              src="/images/crest.png"
              alt=""
              aria-hidden="true"
              className="bento-watermark"
            />
            <div className="bento-heritage-top">
              <span className="bento-pill">
                <Award size={14} />
                Est. 2014 • Visakhapatnam
              </span>
              <div className="bento-year">2014</div>
              <h3>Marvel Academy Heritage</h3>
              <p>
                Founded by practicing Cost &amp; Management Accountants with a single
                mission: stress-free, concept-first education that turns commerce
                students into confident finance professionals.
              </p>
            </div>

            <div className="bento-quote-strip">
              <span>“{COLLEGE_INFO.taglineTelugu}”</span>
              <strong>{COLLEGE_INFO.taglineSub}</strong>
            </div>

            <Link to="/vision" className="bento-action-link">
              <span>Explore Our Vision &amp; Campus</span>
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Right Column Bento Cluster */}
          <div className="bento-right">
            <div className="bento-top-pair">
              {/* Faculty Experience Tile */}
              <Link to="/faculty" className="bento-card bento-stat">
                <div className="bento-stat-head">
                  <div className="bento-icon-box">
                    <GraduationCap size={20} />
                  </div>
                  <div className="bento-monograms" aria-hidden="true">
                    <span>BV</span>
                    <span>RR</span>
                  </div>
                </div>
                <div className="bento-big-num">{yearsExp}+ Yrs</div>
                <h4>Senior Faculty Experience</h4>
                <p>
                  Prof. Bhuvan Vijay (CMA, M.Com, UGC NET) &amp; Prof. Raghu Ram (CMA,
                  M.Com).
                </p>
                <div className="bento-meter">
                  <span style={{ width: inView ? '92%' : '0%' }} />
                </div>
              </Link>

              {/* Alumni & Results Tile */}
              <Link to="/results" className="bento-card bento-stat bento-stat-dark">
                <div className="bento-stat-head">
                  <div className="bento-icon-box gold">
                    <TrendingUp size={20} />
                  </div>
                  <div className="bento-mini-bars" aria-hidden="true">
                    <i style={{ height: '42%' }} />
                    <i style={{ height: '64%' }} />
                    <i style={{ height: '82%' }} />
                    <i style={{ height: '100%' }} />
                  </div>
                </div>
                <div className="bento-big-num gold">{alumniCount}+</div>
                <h4>CA &amp; CMA Success Stories</h4>
                <p>
                  Consistent Foundation, Intermediate &amp; Final qualifiers since 2014.
                </p>
              </Link>
            </div>

            {/* 100% Commerce Focus Interactive Streams Card */}
            <div className="bento-card bento-streams">
              <div className="bento-streams-head">
                <div>
                  <span className="bento-kicker">100% Commerce &amp; Finance Focus</span>
                  <h4>Every Pathway Under One Roof</h4>
                </div>
                <div className="bento-percent">100%</div>
              </div>
              <div className="bento-chip-row">
                {STREAM_CHIPS.map((chip) => (
                  <Link key={chip.label} to={chip.to} className="bento-chip">
                    {chip.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Campus & Hostel Visual Banner */}
            <div
              className="bento-card bento-campus"
              style={{
                backgroundImage:
                  "linear-gradient(95deg, rgba(4, 18, 47, 0.92) 45%, rgba(10, 42, 107, 0.68)), url('/images/marvel-building.jpg')",
              }}
            >
              <div className="bento-campus-info">
                <div className="bento-campus-badges">
                  <span>
                    <Building2 size={14} /> Setharam Nilayam Campus
                  </span>
                  <span>
                    <ShieldCheck size={14} /> CCTV &amp; Separate Boys/Girls Hostels
                  </span>
                </div>
                <p>
                  Low-fee Regular B.Com &amp; BBA degree programmes + scholarships for
                  eligible CA &amp; CMA students.
                </p>
              </div>
              <Link to="/courses/degree" className="btn btn-gold" style={{ flexShrink: 0 }}>
                Scholarships &amp; Degree
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
