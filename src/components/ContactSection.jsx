import { useEffect, useState } from 'react';
import { CheckCircle, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { COLLEGE_INFO } from '../data/collegeData';
import { useReveal } from '../hooks/useReveal';

const COURSE_OPTIONS = [
  'Intermediate (MEC & CEC - Regular)',
  'Intermediate (MEC & CEC - Integrated CA/CMA/IPMAT/CLAT)',
  'Chartered Accountancy (CA - Foundation / Inter / Final)',
  'Cost & Management Accountancy (CMA - Foundation / Inter / Final)',
  'CA / CMA + Regular B.Com / BBA',
  'Specialized Accounting & Taxation (B.Com / M.Com / MBA)',
];

export default function ContactSection({ preselectedCourse }) {
  const [ref, inView] = useReveal();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    course: preselectedCourse || COURSE_OPTIONS[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedCourse) {
      setForm((prev) => ({ ...prev, course: preselectedCourse }));
    }
  }, [preselectedCourse]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/91${COLLEGE_INFO.phones[0]}?text=${encodeURIComponent(
    `Hello Marvel College! I would like to enquire about: ${form.course}. Name: ${
      form.name || 'Student'
    }, Phone: ${form.phone || 'N/A'}`
  )}`;

  return (
    <section id="contact" className="contact-section">
      <div ref={ref} className={`wrap reveal ${inView ? 'in-view' : ''}`}>
        <span className="section-eyebrow">
          <Phone size={15} />
          Contact Us
        </span>
        <h2 className="section-title">Visit Our Campus or Enquire Online</h2>
        <div className="gold-bar" />
        <p className="section-lead">
          Reach out to our admissions desk in Visakhapatnam for course counselling,
          scholarships, and hostel details.
        </p>

        <div className="contact-grid">
          <div className="contact-card">
            <h3
              style={{
                fontSize: '24px',
                color: 'var(--navy)',
                marginBottom: '12px',
              }}
            >
              Admissions &amp; Campus Desk
            </h3>

            {COLLEGE_INFO.phones.map((phone) => (
              <a key={phone} href={`tel:+91${phone}`} className="phone-row">
                <span className="phone-icon">
                  <Phone size={18} />
                </span>
                <span>+91 {phone}</span>
              </a>
            ))}

            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                marginTop: '22px',
                color: 'var(--mute)',
                fontSize: '15px',
              }}
            >
              <MapPin
                size={20}
                color="var(--gold)"
                style={{ flexShrink: 0, marginTop: 3 }}
              />
              <div>
                <strong style={{ color: 'var(--text)', display: 'block', marginBottom: 4 }}>
                  Campus Address
                </strong>
                {COLLEGE_INFO.address}
              </div>
            </div>

            <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{
                  background: '#25d366',
                  color: '#fff',
                  padding: '11px 22px',
                  fontSize: '14px',
                }}
              >
                <MessageCircle size={17} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="contact-card">
            <h3
              style={{
                fontSize: '24px',
                color: 'var(--navy)',
                marginBottom: '18px',
              }}
            >
              Admission Enquiry Form
            </h3>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                className="form-field"
                placeholder="Student Full Name *"
                required
                value={form.name}
                onChange={(e) => {
                  setSubmitted(false);
                  setForm({ ...form, name: e.target.value });
                }}
              />
              <input
                type="tel"
                className="form-field"
                placeholder="Mobile Number (10 digits) *"
                required
                pattern="[0-9+\-\s]{10,15}"
                value={form.phone}
                onChange={(e) => {
                  setSubmitted(false);
                  setForm({ ...form, phone: e.target.value });
                }}
              />
              <select
                className="form-field"
                value={form.course}
                onChange={(e) => {
                  setSubmitted(false);
                  setForm({ ...form, course: e.target.value });
                }}
                aria-label="Select Course"
              >
                {COURSE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <textarea
                rows="3"
                className="form-field"
                placeholder="Any questions? (Hostel, timings, scholarships, etc.)"
                value={form.message}
                onChange={(e) => {
                  setSubmitted(false);
                  setForm({ ...form, message: e.target.value });
                }}
              />
              <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                <Send size={17} />
                <span>Submit Admission Enquiry</span>
              </button>
            </form>

            {submitted && (
              <div className="form-status" role="status">
                <CheckCircle
                  size={17}
                  color="#25d366"
                  style={{ verticalAlign: 'text-bottom', marginRight: 6 }}
                />
                Thank you, <strong>{form.name}</strong>! Your enquiry for{' '}
                <strong>{form.course}</strong> is ready. For instant confirmation,{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'underline', fontWeight: 700 }}
                >
                  send directly on WhatsApp
                </a>{' '}
                or call <strong>7569372766</strong>.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
