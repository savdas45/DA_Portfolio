import { Link } from 'react-router-dom';
import PageMeta from '../components/common/PageMeta';

export default function NotFound() {
  return (
    <section className="case-page-band">
      <PageMeta
        title="Page Not Found | SavdasMer"
        description="The requested page could not be found."
      />
      <div className="editorial-wrap">
        <div className="inner-kicker-row mb-2">
          <span>Error 404</span>
          <span className="inner-kicker-line" aria-hidden="true" />
        </div>
        <h1 className="inner-display-lg mb-3">
          Page not <span className="inner-italic-vermilion">found.</span>
        </h1>
        <p className="mb-4" style={{ maxWidth: '48ch' }}>
          The URL you requested does not exist. Return to the homepage or browse the project archive.
        </p>
        <div className="d-flex flex-wrap gap-3">
          <Link to="/" className="editorial-btn-vermilion">
            Back to Home
          </Link>
          <Link to="/projects" className="inner-btn-outline">
            Explore My Work
          </Link>
        </div>
      </div>
    </section>
  );
}
