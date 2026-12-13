import { useState } from 'react';
import PageMeta from '../components/common/PageMeta';
import { profile } from '../data/profile';

const SUBJECT_OPTIONS = [
  'Job Opportunity',
  'Data Analytics Project',
  'Business Intelligence / Dashboard Inquiry',
  'General Inquiry'
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: SUBJECT_OPTIONS[0],
    message: ''
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', text: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email address, and message.'
      });
      return;
    }

    if (profile.contactFormEndpoint) {
      try {
        setSubmitting(true);
        const response = await fetch(profile.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: formData.subject,
            message: trimmedMessage
          })
        });

        if (!response.ok) {
          throw new Error('Failed to send message');
        }

        setStatus({
          type: 'success',
          text: 'Your message has been sent. Thank you for reaching out.'
        });
        setFormData({
          name: '',
          email: '',
          subject: SUBJECT_OPTIONS[0],
          message: ''
        });
      } catch {
        setStatus({
          type: 'error',
          text: 'Unable to submit right now. Please email savdasmer@gmail.com directly.'
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (profile.email) {
      const subjectText = `[Portfolio — ${formData.subject}] From ${trimmedName}`;
      const bodyText = [
        `Name: ${trimmedName}`,
        `Email: ${trimmedEmail}`,
        `Subject: ${formData.subject}`,
        '',
        trimmedMessage
      ].join('\n');

      const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
        subjectText
      )}&body=${encodeURIComponent(bodyText)}`;

      window.location.href = mailtoHref;
      setStatus({
        type: 'info',
        text: `Opening your email client to send this message to ${profile.email}.`
      });
    }
  };

  return (
    <section className="contact-editorial-band">
      <PageMeta
        title="Contact | SavdasMer — Data Analyst"
        description="Contact SavdasMer for Data Analyst, Business Analyst, Business Intelligence, Data Visualization, and Reporting / MIS opportunities."
      />

      <div className="editorial-wrap">
        <div className="contact-editorial-grid">
          {/* Left Column: Intro, Availability, Icons, Location & Resume */}
          <div className="contact-lead-col">
            <div className="inner-kicker-row mb-2">
              <span>Contact</span>
              <span className="inner-kicker-line" aria-hidden="true" />
            </div>

            <h1 className="inner-display-lg mb-2">
              Let&apos;s talk
              <br />
              <span className="inner-italic-vermilion">data.</span>
            </h1>

            <svg viewBox="0 0 190 16" width="175" height="14" className="mb-3" aria-hidden="true">
              <path d="M 4 10 Q 95 2 184 8" fill="none" stroke="#E5B94E" strokeWidth="5" strokeLinecap="round" />
            </svg>

            <p className="mb-3" style={{ maxWidth: '36ch', fontSize: '1.02rem', lineHeight: 1.55 }}>
              {profile.availability}
            </p>

            <div className="contact-status-line mb-3">
              <span className="contact-status-dot" aria-hidden="true" />
              <span>Open to Opportunities</span>
            </div>

            <div className="contact-actions-bar">
              <div className="contact-icon-group" role="group" aria-label="Direct contact links">
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="contact-icon-btn"
                    aria-label={`Email ${profile.email}`}
                    title={profile.email}
                  >
                    <i className="bi bi-envelope-fill" aria-hidden="true" />
                  </a>
                )}

                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-icon-btn"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                  >
                    <i className="bi bi-linkedin" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={profile.githubRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-icon-btn"
                  aria-label="Data Analysis GitHub repository"
                  title="github.com/savdas45/Data-Analysis"
                >
                  <i className="bi bi-github" aria-hidden="true" />
                </a>
              </div>

              <div className="contact-location-tag">
                <i className="bi bi-geo-alt-fill" style={{ color: '#C84B31' }} aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
            </div>

            {profile.resumeAvailable && (
              <div className="mt-3">
                <a
                  href={profile.resumePath}
                  download
                  className="contact-resume-btn"
                >
                  <i className="bi bi-download" aria-hidden="true" />
                  <span>Download Resume</span>
                  <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Middle Column: Send Me A Message Form */}
          <div className="contact-form-col">
            <div className="inner-kicker-row mb-3">
              <span>Send Me A Message</span>
              <span className="inner-kicker-line" aria-hidden="true" />
            </div>

            <form onSubmit={handleSubmit} className="contact-editorial-form" noValidate>
              <div className="contact-form-row-2">
                <div className="contact-field">
                  <label htmlFor="contact-name" className="contact-field-label">
                    Your Name <span style={{ color: '#C84B31' }}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Savdas Mer"
                    className="contact-input"
                    autoComplete="name"
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email" className="contact-field-label">
                    Your Email <span style={{ color: '#C84B31' }}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. savdasmer@gmail.com"
                    className="contact-input"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject" className="contact-field-label">
                  Subject
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="contact-input contact-select"
                >
                  {SUBJECT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message" className="contact-field-label">
                  Your Message <span style={{ color: '#C84B31' }}>*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity, project, or anything you'd like to discuss..."
                  className="contact-input contact-textarea"
                />
              </div>

              <div className="contact-form-submit-row">
                <button type="submit" className="contact-submit-btn" disabled={submitting}>
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                </button>

                <span className="contact-reply-note">
                  <i className="bi bi-envelope" style={{ color: '#C84B31' }} aria-hidden="true" />
                  <span>Usually replies within 24–48 hours.</span>
                </span>
              </div>

              {status.text && (
                <p
                  role="status"
                  className={`contact-form-status contact-form-status--${status.type}`}
                >
                  {status.text}
                </p>
              )}
            </form>
          </div>

          {/* Right Column: Editorial Data Graphic */}
          <div className="contact-visual-col" aria-hidden="true">
            <svg viewBox="0 0 260 250" width="250" height="240" className="contact-hero-svg">
              <circle cx="152" cy="96" r="80" fill="#E5B94E" />
              <rect x="44" y="180" width="32" height="46" fill="#243D30" />
              <rect x="88" y="156" width="32" height="70" fill="#243D30" />
              <rect x="132" y="128" width="32" height="98" fill="#243D30" />
              <rect x="176" y="88" width="32" height="138" fill="#243D30" />
              <line x1="28" y1="226" x2="226" y2="226" stroke="#282722" strokeWidth="3" />
              <path d="M 60 156 Q 134 128 198 62" fill="none" stroke="#C84B31" strokeWidth="3.5" />
              <polygon points="203,57 188,61 197,71" fill="#C84B31" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
