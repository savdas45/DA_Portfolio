import PageMeta from '../components/common/PageMeta';
import { profile } from '../data/profile';

export default function Contact() {
  return (
    <section className="contact-editorial-band">
      <PageMeta
        title="Contact | SavdasMer — Data Analyst"
        description="Contact SavdasMer for Data Analyst, Business Analyst, Business Intelligence, Data Visualization, and Reporting / MIS opportunities."
      />

      <div className="editorial-wrap">
        <div className="contact-editorial-grid">
          {/* Left Expressive Heading, Availability & Icon Links */}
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

            <p className="mb-4" style={{ maxWidth: '46ch', fontSize: '1.06rem', lineHeight: 1.58 }}>
              {profile.availability}
            </p>

            {/* Direct Contact Icons + Location */}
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
          </div>

          {/* Right Editorial Data Graphic */}
          <div className="contact-visual-col" aria-hidden="true">
            <svg viewBox="0 0 320 290" width="320" height="290" className="contact-hero-svg">
              <circle cx="190" cy="112" r="96" fill="#E5B94E" />
              <rect x="48" y="206" width="38" height="54" fill="#243D30" />
              <rect x="100" y="176" width="38" height="84" fill="#243D30" />
              <rect x="152" y="142" width="38" height="118" fill="#243D30" />
              <rect x="204" y="96" width="38" height="164" fill="#243D30" />
              <line x1="28" y1="260" x2="274" y2="260" stroke="#282722" strokeWidth="3.5" />
              <path d="M 66 176 Q 156 144 234 66" fill="none" stroke="#C84B31" strokeWidth="4" />
              <polygon points="240,60 222,65 233,77" fill="#C84B31" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
