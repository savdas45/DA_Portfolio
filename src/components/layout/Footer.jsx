import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="contact-cta-band">
      <div className="editorial-wrap">
        <div className="row gy-3 align-items-end justify-content-between">
          <div className="col-lg-7">
            <h2 className="section-display-title mb-3">
              Let&apos;s talk data.
            </h2>
            <p className="mb-0" style={{ maxWidth: '48ch', opacity: 0.95 }}>
              Open to Data Analyst, Business Intelligence, Data Visualization, and Reporting opportunities.
            </p>
          </div>

          <div className="col-lg-5 d-flex flex-wrap align-items-center justify-content-lg-end gap-4">
            <Link to="/contact" className="contact-cta-link">
              Contact <i className="bi bi-arrow-up-right" aria-hidden="true" />
            </Link>
            <a
              href={profile.githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-cta-link"
            >
              GitHub <i className="bi bi-arrow-up-right" aria-hidden="true" />
            </a>
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-cta-link"
              >
                LinkedIn <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </a>
            )}
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="contact-cta-link">
                {profile.email} <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="compact-editorial-footer">
          <span className="font-display fw-bold">{profile.brandName}.</span>
          <span>© {year} {profile.brandName}</span>
        </div>
      </div>
    </footer>
  );
}
