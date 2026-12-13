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
          {/* Left Expressive Heading */}
          <div>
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

            <p className="mb-0" style={{ maxWidth: '38ch', fontSize: '1.05rem', lineHeight: 1.55 }}>
              {profile.availability}
            </p>
          </div>

          {/* Middle Contact Directory (Configured Links Only) */}
          <div className="contact-directory-col">
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="contact-directory-row contact-dir-link">
                <div>
                  <div className="contact-dir-label">Email</div>
                  <div className="contact-dir-value">{profile.email}</div>
                </div>
                <i className="bi bi-arrow-up-right fs-5" style={{ color: '#C84B31' }} aria-hidden="true" />
              </a>
            )}

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-directory-row contact-dir-link"
              >
                <div>
                  <div className="contact-dir-label">LinkedIn</div>
                  <div className="contact-dir-value">
                    {profile.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '')}
                  </div>
                </div>
                <i className="bi bi-arrow-up-right fs-5" style={{ color: '#C84B31' }} aria-hidden="true" />
              </a>
            )}

            <a
              href={profile.githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-directory-row contact-dir-link"
            >
              <div>
                <div className="contact-dir-label">GitHub</div>
                <div className="contact-dir-value">github.com/savdas45</div>
              </div>
              <i className="bi bi-arrow-up-right fs-5" style={{ color: '#C84B31' }} aria-hidden="true" />
            </a>

            <a
              href={profile.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-directory-row contact-dir-link"
            >
              <div>
                <div className="contact-dir-label">Analytics Repository</div>
                <div className="contact-dir-value">savdas45/Data-Analysis</div>
              </div>
              <i className="bi bi-arrow-up-right fs-5" style={{ color: '#C84B31' }} aria-hidden="true" />
            </a>

            <div className="contact-directory-row">
              <div>
                <div className="contact-dir-label">Location</div>
                <div className="contact-dir-value d-flex align-items-center gap-2">
                  <i className="bi bi-geo-alt-fill" style={{ color: '#C84B31', fontSize: '1.05rem' }} aria-hidden="true" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Data Graphic */}
          <div className="d-flex justify-content-lg-end" aria-hidden="true">
            <svg viewBox="0 0 260 250" width="260" height="250" style={{ maxWidth: '100%', height: 'auto' }}>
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
