import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { ArrowRight } from 'lucide-react';
import { db } from '../firebase';
import PageHero from '../components/PageHero';
import SeoHead from '../components/SeoHead';

export default function BlogsPage() {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const q = query(collection(db, 'blogs'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setPosts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const categories = [
    'All',
    ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean))),
  ];
  const visible =
    filter === 'All' ? posts : posts.filter((p) => p.category === filter);

  return (
    <>
      <SeoHead
        title="Commerce & Finance Blogs"
        description="CA, CMA, MEC, CEC, and B.Com career guides, exam tips, and updates from Marvel College Visakhapatnam."
        path="/blogs"
      />
      <PageHero title="Blogs" breadcrumb="Blogs" bgImage="/images/page-bg-library.jpg" />

      <main>
        <section style={{ minHeight: '42vh' }}>
          <div className="wrap">
            {posts.length > 0 && (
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

                <div className="courses-grid-2col" style={{ marginTop: '28px' }}>
                  {visible.map((post) => (
                    <article key={post.id} className="course-card">
                      {post.imageUrl && (
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          className="media-card-img"
                        />
                      )}
                      <div className="media-badge">{post.category}</div>
                      <h3 style={{ fontSize: '22px' }}>{post.title}</h3>
                      <p style={{ fontSize: '14.5px', color: 'var(--mute)', flex: 1 }}>
                        {post.metaDescription}
                      </p>
                      <Link
                        to={`/blogs/${post.slug}`}
                        className="btn btn-gold"
                        style={{ width: 'fit-content', padding: '10px 20px', fontSize: '14px' }}
                      >
                        <span>Read Article</span>
                        <ArrowRight size={15} />
                      </Link>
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
