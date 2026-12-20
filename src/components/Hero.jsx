import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Trophy } from 'lucide-react';
import { COLLEGE_INFO } from '../data/collegeData';

const HERO_IMAGES = [
  '/images/hero-bg.jpg',
  '/images/hero-bg-2.jpg',
  '/images/hero-bg-3.jpg',
];

export default function Hero() {
  const canvasRef = useRef(null);
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = 0;
    let height = 0;
    const particles = [];
    const COUNT = 46;

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.8,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 216, 107, 0.48)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(255, 216, 107, ${(1 - dist / 125) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      draw();
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <header id="top" className="hero">
      <div className="hero-bg-stack" aria-hidden="true">
        {HERO_IMAGES.map((src, idx) => (
          <div
            key={src}
            className={`hero-bg-slide ${idx === bgIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
        <div className="hero-bg-overlay" />
      </div>

      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      <div className="wrap hero-grid">
        <div>
          <div className="hero-badge">
            <Award size={15} />
            <span>Est. {COLLEGE_INFO.established} • Visakhapatnam</span>
          </div>

          <h1>
            Forging Future-Ready
            <span className="shimmer">Finance Leaders</span>
          </h1>

          <p className="hero-desc">
            {COLLEGE_INFO.fullTitle} is an exclusive commerce &amp; finance institution in
            Visakhapatnam offering Intermediate (MEC &amp; CEC), CA, CMA, IPMAT, CLAT, and
            specialized B.Com, M.Com &amp; MBA programmes.
          </p>

          <div className="hero-cta">
            <Link to="/courses" className="btn btn-gold">
              <span>Explore Courses</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/results" className="btn btn-outline-light">
              <Trophy size={17} />
              <span>View Our Results</span>
            </Link>
          </div>
        </div>

        <div className="hero-crest">
          <img
            src="/images/crest.png"
            alt="Marvel College Glossy Navy and Gold Academic Crest"
          />
        </div>
      </div>
    </header>
  );
}
