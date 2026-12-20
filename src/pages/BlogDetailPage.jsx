import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { db } from '../firebase';
import PageHero from '../components/PageHero';
import SeoHead from '../components/SeoHead';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadPost = async () => {
      try {
        const q = query(
          collection(db, 'blogs'),
          where('slug', '==', slug),
          limit(1)
        );
        const snap = await getDocs(q);
        if (active) {
          setPost(snap.empty ? null : { id: snap.docs[0].id, ...snap.docs[0].data() });
        }
      } catch {
        if (active) setPost(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadPost();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <>
        <PageHero title="Loading Article..." breadcrumb="Blogs" bgImage="/images/page-bg-library.jpg" />
        <main>
          <section style={{ minHeight: '40vh' }}>
            <div className="wrap">
              <p style={{ color: 'var(--mute)' }}>Fetching article...</p>
            </div>
          </section>
        </main>
      </>
    );
  }

  if (!post) {
    return (
      <>
        <SeoHead title="Blog Not Found" path={`/blogs/${slug}`} />
        <PageHero
          title="Article Not Found"
          subtitle="This blog post may have been removed or the URL slug is incorrect."
          breadcrumb="Blogs"
          bgImage="/images/page-bg-library.jpg"
        />
        <main>
          <section>
            <div className="wrap">
              <Link to="/blogs" className="btn btn-gold">
                <ArrowLeft size={16} />
                <span>Back to All Blogs</span>
              </Link>
            </div>
          </section>
        </main>
      </>
    );
  }

  const publishedDate = post.createdAt?.toDate
    ? post.createdAt.toDate().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Marvel College';

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: post.imageUrl || '/images/crest.png',
    author: {
      '@type': 'Person',
      name: post.author || 'Marvel College Faculty',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Marvel College of Commerce & Finance',
    },
  };

  return (
    <>
      <SeoHead
        title={post.title}
        description={post.metaDescription}
        path={`/blogs/${post.slug}`}
        image={post.imageUrl || '/images/crest.png'}
        type="article"
        schema={blogSchema}
      />

      <PageHero
        title={post.title}
        subtitle={post.metaDescription}
        breadcrumb={`Blogs / ${post.category}`}
        bgImage={post.imageUrl || '/images/page-bg-library.jpg'}
      />

      <main>
        <section>
          <div className="wrap" style={{ maxWidth: '860px' }}>
            <div className="detail-card">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '18px',
                  fontSize: '14px',
                  color: 'var(--mute)',
                  marginBottom: '20px',
                  paddingBottom: '14px',
                  borderBottom: '1px solid var(--card-border)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <User size={15} color="var(--gold)" />
                  {post.author || 'Marvel College Faculty'}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Calendar size={15} color="var(--gold)" />
                  {publishedDate}
                </span>
              </div>

              {post.imageUrl && (
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  style={{
                    width: '100%',
                    maxHeight: '420px',
                    objectFit: 'cover',
                    borderRadius: '16px',
                    marginBottom: '24px',
                  }}
                />
              )}

              <div
                style={{
                  fontSize: '16.5px',
                  lineHeight: 1.85,
                  whiteSpace: 'pre-line',
                  color: 'var(--text)',
                }}
              >
                {post.content}
              </div>
            </div>

            <Link to="/blogs" className="btn btn-gold">
              <ArrowLeft size={16} />
              <span>Back to All Blogs</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
