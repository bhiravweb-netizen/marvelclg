import { useEffect, useState } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { X } from 'lucide-react';
import { db } from '../firebase';
import PageHero from '../components/PageHero';
import SeoHead from '../components/SeoHead';

export default function GalleryPage() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const categories = [
    'All',
    ...Array.from(new Set(items.map((i) => i.category).filter(Boolean))),
  ];
  const visible =
    filter === 'All' ? items : items.filter((i) => i.category === filter);

  return (
    <>
      <SeoHead
        title="Campus & Events Gallery"
        description="Photos from Marvel College of Commerce & Finance, Setharam Nilayam, Visakhapatnam — classrooms, guest lectures, and student activities."
        path="/gallery"
      />
      <PageHero title="Gallery" breadcrumb="Gallery" bgImage="/images/hero-bg-3.jpg" />

      <main>
        <section style={{ minHeight: '42vh' }}>
          <div className="wrap">
            {items.length > 0 && (
              <>
                <div className="filter-tabs" style={{ marginTop: 0 }}>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-tab ${filter === cat ? 'active' : ''}`}
                      onClick={() => setFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="courses-grid" style={{ marginTop: '28px' }}>
                  {visible.map((item) => (
                    <article
                      key={item.id}
                      className="course-card"
                      style={{ cursor: 'pointer' }}
                      onClick={() => setLightbox(item)}
                    >
                      {item.imageUrl && (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="media-card-img"
                        />
                      )}
                      <div className="media-badge">{item.category}</div>
                      <h3 style={{ fontSize: '20px' }}>{item.title}</h3>
                      {item.description && (
                        <p style={{ margin: '6px 0 0', fontSize: '14px', color: 'var(--mute)' }}>
                          {item.description}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close image preview"
          >
            <X size={22} />
          </button>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.imageUrl} alt={lightbox.title} />
            <div style={{ marginTop: '12px', color: '#fff', textAlign: 'center' }}>
              <strong style={{ fontSize: '18px', color: 'var(--gold2)' }}>
                {lightbox.title}
              </strong>
              {lightbox.description && (
                <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#d6e0ff' }}>
                  {lightbox.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
