import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Lock,
  LogOut,
  PlusCircle,
  Trash2,
  Trophy,
  Upload,
} from 'lucide-react';
import { db } from '../firebase';
import PageHero from '../components/PageHero';
import SeoHead from '../components/SeoHead';

const ADMIN_ID = 'marvel';
const ADMIN_PASS = 'marvel@123';

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function compressImageToDataUrl(file, maxWidth = 1000, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadImageSmart(file) {
  return await compressImageToDataUrl(file, 900, 0.78);
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem('marvel-admin') === '1'
  );
  const [loginId, setLoginId] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const [tab, setTab] = useState('results');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);

  // Collections state
  const [resultsList, setResultsList] = useState([]);
  const [blogsList, setBlogsList] = useState([]);
  const [galleryList, setGalleryList] = useState([]);

  // Result form
  const [resForm, setResForm] = useState({
    studentName: '',
    exam: 'CA Foundation',
    score: '',
    year: String(new Date().getFullYear()),
  });
  const [resFile, setResFile] = useState(null);
  const [resPreview, setResPreview] = useState('');

  // Blog form
  const [blogForm, setBlogForm] = useState({
    title: '',
    slug: '',
    category: 'CA & CMA',
    author: 'Prof. Bhuvan Vijay Sir',
    metaDescription: '',
    content: '',
  });
  const [slugEdited, setSlugEdited] = useState(false);
  const [blogFile, setBlogFile] = useState(null);
  const [blogPreview, setBlogPreview] = useState('');

  // Gallery form
  const [galForm, setGalForm] = useState({
    title: '',
    category: 'Campus',
    description: '',
  });
  const [galFile, setGalFile] = useState(null);
  const [galPreview, setGalPreview] = useState('');

  useEffect(() => {
    if (!authed) return;

    const unsubResults = onSnapshot(
      query(collection(db, 'results'), orderBy('createdAt', 'desc')),
      (snap) => setResultsList(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => setErrorMsg(`Firestore Results error: ${err.message}`)
    );

    const unsubBlogs = onSnapshot(
      query(collection(db, 'blogs'), orderBy('createdAt', 'desc')),
      (snap) => setBlogsList(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => setErrorMsg(`Firestore Blogs error: ${err.message}`)
    );

    const unsubGallery = onSnapshot(
      query(collection(db, 'gallery'), orderBy('createdAt', 'desc')),
      (snap) => setGalleryList(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => setErrorMsg(`Firestore Gallery error: ${err.message}`)
    );

    return () => {
      unsubResults();
      unsubBlogs();
      unsubGallery();
    };
  }, [authed]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginId.trim() === ADMIN_ID && loginPass === ADMIN_PASS) {
      sessionStorage.setItem('marvel-admin', '1');
      setAuthed(true);
      setLoginError('');
    } else {
      setLoginError('Invalid Admin ID or Password.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('marvel-admin');
    setAuthed(false);
  };

  const handleAddResult = async (e) => {
    e.preventDefault();
    setBusy(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      let imageUrl = '';
      if (resFile) {
        imageUrl = await uploadImageSmart(resFile, 'results');
      }
      await addDoc(collection(db, 'results'), {
        ...resForm,
        imageUrl,
        createdAt: serverTimestamp(),
      });
      setResForm({
        studentName: '',
        exam: 'CA Foundation',
        score: '',
        year: String(new Date().getFullYear()),
      });
      setResFile(null);
      setResPreview('');
      setStatusMsg('Result published immediately to /results!');
    } catch (err) {
      setErrorMsg(`Failed to publish result: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const handleAddBlog = async (e) => {
    e.preventDefault();
    setBusy(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      let imageUrl = '';
      if (blogFile) {
        imageUrl = await uploadImageSmart(blogFile, 'blogs');
      }
      const finalSlug = slugify(blogForm.slug || blogForm.title);
      await addDoc(collection(db, 'blogs'), {
        ...blogForm,
        slug: finalSlug,
        imageUrl,
        createdAt: serverTimestamp(),
      });
      setBlogForm({
        title: '',
        slug: '',
        category: 'CA & CMA',
        author: 'Prof. Bhuvan Vijay Sir',
        metaDescription: '',
        content: '',
      });
      setSlugEdited(false);
      setBlogFile(null);
      setBlogPreview('');
      setStatusMsg(`Blog published at /blogs/${finalSlug}!`);
    } catch (err) {
      setErrorMsg(`Failed to publish blog: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const handleAddGallery = async (e) => {
    e.preventDefault();
    if (!galFile) {
      setErrorMsg('Please select an image to upload.');
      return;
    }
    setBusy(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      const imageUrl = await uploadImageSmart(galFile, 'gallery');
      await addDoc(collection(db, 'gallery'), {
        ...galForm,
        imageUrl,
        createdAt: serverTimestamp(),
      });
      setGalForm({ title: '', category: 'Campus', description: '' });
      setGalFile(null);
      setGalPreview('');
      setStatusMsg('Photo uploaded immediately to /gallery!');
    } catch (err) {
      setErrorMsg(`Failed to upload gallery photo: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (colName, id) => {
    setErrorMsg('');
    setStatusMsg('');
    try {
      await deleteDoc(doc(db, colName, id));
      setStatusMsg('Item removed.');
    } catch (err) {
      setErrorMsg(`Delete failed: ${err.message}`);
    }
  };

  if (!authed) {
    return (
      <>
        <SeoHead title="Admin Portal" path="/admin" />
        <PageHero
          title="Admin Portal"
          subtitle="Manage Results, SEO Blogs, and Gallery images for Marvel College."
          breadcrumb="Admin"
          bgImage="/images/hero-bg.jpg"
        />
        <main>
          <section>
            <div className="wrap" style={{ maxWidth: '460px' }}>
              <div className="contact-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '18px',
                  }}
                >
                  <div className="phone-icon">
                    <Lock size={18} />
                  </div>
                  <h2 style={{ fontSize: '24px', color: 'var(--navy)' }}>Admin Sign In</h2>
                </div>

                <form onSubmit={handleLogin}>
                  <input
                    type="text"
                    className="form-field"
                    placeholder="Admin ID"
                    required
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                  />
                  <input
                    type="password"
                    className="form-field"
                    placeholder="Password"
                    required
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                  />
                  {loginError && (
                    <p style={{ color: '#c62828', fontSize: '14px', margin: '0 0 12px' }}>
                      {loginError}
                    </p>
                  )}
                  <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                    Sign In to Admin Portal
                  </button>
                </form>
              </div>
            </div>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <SeoHead title="Admin Portal" path="/admin" />
      <PageHero
        title="Marvel College Admin Portal"
        subtitle="Upload Results, publish SEO Blogs with custom slugs, and add Gallery photos immediately."
        breadcrumb="Admin"
        bgImage="/images/hero-bg.jpg"
      >
        <div style={{ marginTop: '18px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleLogout}
            className="btn btn-outline-light"
            style={{ padding: '9px 18px', fontSize: '13.5px' }}
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </PageHero>

      <main>
        <section>
          <div className="wrap">
            <div className="filter-tabs" style={{ marginTop: 0, marginBottom: '26px' }}>
              <button
                type="button"
                className={`filter-tab ${tab === 'results' ? 'active' : ''}`}
                onClick={() => setTab('results')}
              >
                <Trophy size={15} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                Results ({resultsList.length})
              </button>
              <button
                type="button"
                className={`filter-tab ${tab === 'blogs' ? 'active' : ''}`}
                onClick={() => setTab('blogs')}
              >
                <FileText size={15} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                Blogs ({blogsList.length})
              </button>
              <button
                type="button"
                className={`filter-tab ${tab === 'gallery' ? 'active' : ''}`}
                onClick={() => setTab('gallery')}
              >
                <ImageIcon size={15} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                Gallery ({galleryList.length})
              </button>
            </div>

            {statusMsg && (
              <div className="form-status" style={{ marginBottom: '20px' }}>
                <CheckCircle2
                  size={17}
                  color="#25d366"
                  style={{ verticalAlign: 'text-bottom', marginRight: 6 }}
                />
                {statusMsg}
              </div>
            )}

            {errorMsg && (
              <div
                className="form-status"
                style={{
                  marginBottom: '20px',
                  background: 'rgba(198, 40, 40, 0.1)',
                  borderColor: 'rgba(198, 40, 40, 0.35)',
                  color: '#b71c1c',
                }}
              >
                {errorMsg}
              </div>
            )}

            {/* RESULTS TAB */}
            {tab === 'results' && (
              <div className="contact-grid" style={{ marginTop: 0 }}>
                <div className="contact-card">
                  <h3 style={{ color: 'var(--navy)', marginBottom: '16px' }}>
                    <PlusCircle size={18} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                    Add Student Result
                  </h3>
                  <form onSubmit={handleAddResult}>
                    <input
                      type="text"
                      className="form-field"
                      placeholder="Student Name / Headline *"
                      required
                      value={resForm.studentName}
                      onChange={(e) =>
                        setResForm({ ...resForm, studentName: e.target.value })
                      }
                    />
                    <select
                      className="form-field"
                      value={resForm.exam}
                      onChange={(e) => setResForm({ ...resForm, exam: e.target.value })}
                    >
                      <option>CA Foundation</option>
                      <option>CA Intermediate</option>
                      <option>CA Final</option>
                      <option>CMA Foundation</option>
                      <option>CMA Intermediate</option>
                      <option>CMA Final</option>
                      <option>Intermediate MEC / CEC</option>
                      <option>B.Com / BBA</option>
                    </select>
                    <input
                      type="text"
                      className="form-field"
                      placeholder="Rank / Marks / Achievement (e.g. AIR 18 or 340/400) *"
                      required
                      value={resForm.score}
                      onChange={(e) => setResForm({ ...resForm, score: e.target.value })}
                    />
                    <input
                      type="text"
                      className="form-field"
                      placeholder="Year (e.g. 2026)"
                      value={resForm.year}
                      onChange={(e) => setResForm({ ...resForm, year: e.target.value })}
                    />
                    <label className="upload-box">
                      <Upload size={18} />
                      <span>{resFile ? resFile.name : 'Upload Student / Result Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            setResFile(f);
                            setResPreview(URL.createObjectURL(f));
                          }
                        }}
                      />
                    </label>
                    {resPreview && (
                      <img src={resPreview} alt="Preview" className="admin-preview-img" />
                    )}
                    <button
                      type="submit"
                      disabled={busy}
                      className="btn btn-gold"
                      style={{ width: '100%', marginTop: '12px' }}
                    >
                      {busy ? 'Uploading...' : 'Publish Result'}
                    </button>
                  </form>
                </div>

                <div className="contact-card">
                  <h3 style={{ color: 'var(--navy)', marginBottom: '16px' }}>
                    Published Results ({resultsList.length})
                  </h3>
                  <div className="admin-list">
                    {resultsList.length === 0 && (
                      <p style={{ color: 'var(--mute)' }}>No results uploaded yet.</p>
                    )}
                    {resultsList.map((item) => (
                      <div key={item.id} className="admin-list-row">
                        {item.imageUrl && (
                          <img src={item.imageUrl} alt={item.studentName} />
                        )}
                        <div style={{ flex: 1 }}>
                          <strong>{item.studentName}</strong>
                          <span>
                            {item.exam} • {item.score} ({item.year})
                          </span>
                        </div>
                        <button
                          type="button"
                          className="admin-del-btn"
                          onClick={() => handleDelete('results', item.id)}
                          aria-label="Delete result"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* BLOGS TAB */}
            {tab === 'blogs' && (
              <div className="contact-grid" style={{ marginTop: 0 }}>
                <div className="contact-card">
                  <h3 style={{ color: 'var(--navy)', marginBottom: '16px' }}>
                    <PlusCircle size={18} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                    Publish SEO Blog Post
                  </h3>
                  <form onSubmit={handleAddBlog}>
                    <input
                      type="text"
                      className="form-field"
                      placeholder="Blog Title *"
                      required
                      value={blogForm.title}
                      onChange={(e) => {
                        const t = e.target.value;
                        setBlogForm((prev) => ({
                          ...prev,
                          title: t,
                          slug: slugEdited ? prev.slug : slugify(t),
                        }));
                      }}
                    />
                    <input
                      type="text"
                      className="form-field"
                      placeholder="URL Slug (e.g. ca-foundation-tips-visakhapatnam) *"
                      required
                      value={blogForm.slug}
                      onChange={(e) => {
                        setSlugEdited(true);
                        setBlogForm({ ...blogForm, slug: slugify(e.target.value) });
                      }}
                    />
                    <select
                      className="form-field"
                      value={blogForm.category}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, category: e.target.value })
                      }
                    >
                      <option>CA &amp; CMA</option>
                      <option>Intermediate</option>
                      <option>Degree &amp; PG</option>
                      <option>Study Tips</option>
                      <option>Admissions</option>
                    </select>
                    <input
                      type="text"
                      className="form-field"
                      placeholder="Author Name"
                      value={blogForm.author}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, author: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      className="form-field"
                      placeholder="SEO Meta Description (150-160 chars) *"
                      required
                      value={blogForm.metaDescription}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, metaDescription: e.target.value })
                      }
                    />
                    <textarea
                      rows="5"
                      className="form-field"
                      placeholder="Full Blog Article Content *"
                      required
                      value={blogForm.content}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, content: e.target.value })
                      }
                    />
                    <label className="upload-box">
                      <Upload size={18} />
                      <span>{blogFile ? blogFile.name : 'Upload Blog Cover Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            setBlogFile(f);
                            setBlogPreview(URL.createObjectURL(f));
                          }
                        }}
                      />
                    </label>
                    {blogPreview && (
                      <img src={blogPreview} alt="Preview" className="admin-preview-img" />
                    )}
                    <button
                      type="submit"
                      disabled={busy}
                      className="btn btn-gold"
                      style={{ width: '100%', marginTop: '12px' }}
                    >
                      {busy ? 'Publishing...' : 'Publish Blog Post'}
                    </button>
                  </form>
                </div>

                <div className="contact-card">
                  <h3 style={{ color: 'var(--navy)', marginBottom: '16px' }}>
                    Published Blogs ({blogsList.length})
                  </h3>
                  <div className="admin-list">
                    {blogsList.length === 0 && (
                      <p style={{ color: 'var(--mute)' }}>No blogs published yet.</p>
                    )}
                    {blogsList.map((post) => (
                      <div key={post.id} className="admin-list-row">
                        {post.imageUrl && <img src={post.imageUrl} alt={post.title} />}
                        <div style={{ flex: 1 }}>
                          <strong>{post.title}</strong>
                          <span>/blogs/{post.slug}</span>
                        </div>
                        <Link
                          to={`/blogs/${post.slug}`}
                          className="admin-del-btn"
                          style={{ color: 'var(--navy)' }}
                          title="Open blog URL"
                        >
                          <ExternalLink size={16} />
                        </Link>
                        <button
                          type="button"
                          className="admin-del-btn"
                          onClick={() => handleDelete('blogs', post.id)}
                          aria-label="Delete blog"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* GALLERY TAB */}
            {tab === 'gallery' && (
              <div className="contact-grid" style={{ marginTop: 0 }}>
                <div className="contact-card">
                  <h3 style={{ color: 'var(--navy)', marginBottom: '16px' }}>
                    <PlusCircle size={18} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                    Upload Gallery Photo
                  </h3>
                  <form onSubmit={handleAddGallery}>
                    <input
                      type="text"
                      className="form-field"
                      placeholder="Photo Title *"
                      required
                      value={galForm.title}
                      onChange={(e) => setGalForm({ ...galForm, title: e.target.value })}
                    />
                    <select
                      className="form-field"
                      value={galForm.category}
                      onChange={(e) =>
                        setGalForm({ ...galForm, category: e.target.value })
                      }
                    >
                      <option>Campus</option>
                      <option>Academics</option>
                      <option>Student Life</option>
                      <option>Events</option>
                    </select>
                    <textarea
                      rows="3"
                      className="form-field"
                      placeholder="Short Caption / Description"
                      value={galForm.description}
                      onChange={(e) =>
                        setGalForm({ ...galForm, description: e.target.value })
                      }
                    />
                    <label className="upload-box">
                      <Upload size={18} />
                      <span>{galFile ? galFile.name : 'Choose Image to Upload *'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            setGalFile(f);
                            setGalPreview(URL.createObjectURL(f));
                          }
                        }}
                      />
                    </label>
                    {galPreview && (
                      <img src={galPreview} alt="Preview" className="admin-preview-img" />
                    )}
                    <button
                      type="submit"
                      disabled={busy}
                      className="btn btn-gold"
                      style={{ width: '100%', marginTop: '12px' }}
                    >
                      {busy ? 'Uploading...' : 'Upload to Gallery'}
                    </button>
                  </form>
                </div>

                <div className="contact-card">
                  <h3 style={{ color: 'var(--navy)', marginBottom: '16px' }}>
                    Gallery Photos ({galleryList.length})
                  </h3>
                  <div className="admin-list">
                    {galleryList.length === 0 && (
                      <p style={{ color: 'var(--mute)' }}>No gallery photos uploaded yet.</p>
                    )}
                    {galleryList.map((item) => (
                      <div key={item.id} className="admin-list-row">
                        {item.imageUrl && <img src={item.imageUrl} alt={item.title} />}
                        <div style={{ flex: 1 }}>
                          <strong>{item.title}</strong>
                          <span>{item.category}</span>
                        </div>
                        <button
                          type="button"
                          className="admin-del-btn"
                          onClick={() => handleDelete('gallery', item.id)}
                          aria-label="Delete photo"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
