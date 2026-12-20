import { useEffect, useState } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { Award } from 'lucide-react';
import { db } from '../firebase';
import PageHero from '../components/PageHero';
import SeoHead from '../components/SeoHead';

export default function ResultsPage() {
  const [results, setResults] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const q = query(collection(db, 'results'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setResults(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const exams = ['All', ...Array.from(new Set(results.map((r) => r.exam).filter(Boolean)))];
  const visible =
    filter === 'All' ? results : results.filter((r) => r.exam === filter);

  return (
    <>
      <SeoHead
        title="Results & Toppers"
        description="CA, CMA, and Intermediate MEC & CEC toppers and rankers from Marvel College of Commerce & Finance, Visakhapatnam."
        path="/results"
      />
      <PageHero title="Results" breadcrumb="Results" bgImage="/images/hero-bg.jpg" />

      <main>
        <section style={{ minHeight: '42vh' }}>
          <div className="wrap">
            {results.length > 0 && (
              <>
                <div className="filter-tabs" style={{ marginTop: 0 }}>
                  {exams.map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      className={`filter-tab ${filter === ex ? 'active' : ''}`}
                      onClick={() => setFilter(ex)}
                    >
                      {ex}
                    </button>
                  ))}
                </div>

                <div className="courses-grid" style={{ marginTop: '28px' }}>
                  {visible.map((item) => (
                    <article key={item.id} className="course-card">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.studentName}
                          className="media-card-img"
                        />
                      ) : (
                        <div className="course-icon">
                          <Award size={24} />
                        </div>
                      )}
                      <div className="media-badge">{item.exam}</div>
                      <h3 style={{ fontSize: '21px' }}>{item.studentName}</h3>
                      <p style={{ margin: '6px 0 0', fontWeight: 600, color: 'var(--navy)' }}>
                        {item.score} {item.year ? `• ${item.year}` : ''}
                      </p>
                    </article>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
