import { Link } from 'react-router-dom';
import PageMeta from '../components/common/PageMeta';
import { profile } from '../data/profile';
import { getProjectBySlug } from '../data/projects';

const HERO_COMMUTE_BARS = [
  { label: '0–1 mi', rate: 54.6, peak: false },
  { label: '1–2 mi', rate: 45.6, peak: false },
  { label: '2–5 mi', rate: 58.6, peak: true },
  { label: '5–10 mi', rate: 39.6, peak: false },
  { label: '10+ mi', rate: 29.7, peak: false }
];

const TOOLS_STRIP = [
  { label: 'Excel', category: 'Excel' },
  { label: 'SQL', category: 'SQL / MySQL' },
  { label: 'Python', category: 'Python / Pandas' },
  { label: 'Power BI', category: 'Power BI' },
  { label: 'Tableau', category: 'Tableau' },
  { label: 'Databricks', category: 'Databricks' }
];

export default function Home() {
  const emissionProject = getProjectBySlug('us-emission-databricks-dashboard');
  const surveyProject = getProjectBySlug('data-professional-survey-power-bi');

  return (
    <div>
      <PageMeta
        title="SavdasMer | Data Analyst"
        description="SavdasMer — Data Analyst exploring data, uncovering patterns, and turning complex information into meaningful insights across Excel, SQL, Python, Power BI, Tableau, and Databricks."
      />

      {/* Asymmetric Retro Editorial Hero */}
      <section className="retro-hero">
        <div className="editorial-wrap">
          <div className="row align-items-center gy-4 gy-lg-5">
            <div className="col-lg-8">
              <div className="hero-kicker">
                <span className="hero-kicker-rule" aria-hidden="true" />
                <span>{profile.brandName} · {profile.title}</span>
              </div>

              <h1 className="hero-headline">
                Making sense
                <br />
                of <span className="hero-headline-accent">numbers.</span>
              </h1>

              <p className="hero-lead">
                Exploring data, uncovering patterns and turning complex information into meaningful insights through structured analysis and clear dashboards.
              </p>

              <div className="d-flex flex-wrap align-items-center gap-4">
                <Link to="/projects" className="editorial-btn-vermilion">
                  <span>Explore my work</span>
                  <i className="bi bi-arrow-down-right" aria-hidden="true" />
                </Link>

                <a
                  href={profile.githubRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-secondary-link"
                >
                  GitHub Repository <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="hero-graphic-stage">
                <div className="hero-mustard-disc">
                  <svg
                    viewBox="0 0 240 165"
                    width="240"
                    height="165"
                    className="hero-disc-svg"
                    role="img"
                    aria-label="Bike sales conversion rates by commute distance: 54.6%, 45.6%, 58.6% peak, 39.6%, and 29.7%"
                  >
                    {HERO_COMMUTE_BARS.map((bar, idx) => {
                      const barHeight = Math.round((bar.rate / 60) * 140);
                      const x = 10 + idx * 46;
                      const y = 152 - barHeight;
                      return (
                        <rect
                          key={bar.label}
                          x={x}
                          y={y}
                          width="32"
                          height={barHeight}
                          fill={bar.peak ? '#C84B31' : '#243D30'}
                        />
                      );
                    })}
                    <line x1="0" y1="154" x2="240" y2="154" stroke="#282722" strokeWidth="3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Analytics Tools Strip */}
      <section className="tools-strip-band" aria-label="Core Analytics Tools">
        <div className="editorial-wrap">
          <ul className="tools-strip-list">
            {TOOLS_STRIP.map((tool, index) => (
              <li key={tool.label} className="d-flex align-items-center gap-3">
                <Link
                  to={`/projects?category=${encodeURIComponent(tool.category)}`}
                  className="tools-strip-link"
                >
                  {tool.label}
                </Link>
                {index < TOOLS_STRIP.length - 1 && (
                  <span className="tools-strip-sep d-none d-md-inline" aria-hidden="true">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Selected Work (Forest Green) */}
      <section className="selected-work-band">
        <div className="editorial-wrap">
          <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-3 mb-4">
            <h2 className="section-display-title mb-0">Selected work.</h2>
            <Link to="/projects" className="selected-all-link">
              All 10 projects <i className="bi bi-arrow-up-right" aria-hidden="true" />
            </Link>
          </div>

          {/* 01 — Large Featured Project Composition */}
          {emissionProject && (
            <article className="featured-lead-spread">
              <div className="row align-items-center gy-4 gx-lg-5">
                <div className="col-lg-7">
                  <div className="featured-screenshot-mat">
                    <img
                      src={emissionProject.coverImage}
                      alt="Databricks United States Emission Breakdown Dashboard"
                      width="1600"
                      height="830"
                    />
                  </div>
                </div>

                <div className="col-lg-5">
                  <div className="project-number-label mb-2">
                    01 / {emissionProject.category}
                  </div>
                  <h3 className="h2 fw-bold mb-3">
                    {emissionProject.title}
                  </h3>
                  <p className="mb-4" style={{ maxWidth: '46ch', opacity: 0.92 }}>
                    Analyzes U.S. county and state CO2e emissions using a spatial map, per-capita scatter plot, and state percentage rankings across top emitters like Texas (20.63%) and Maricopa County (9.81M mton).
                  </p>
                  <Link
                    to={`/projects/${emissionProject.slug}`}
                    className="editorial-view-link"
                  >
                    <span>View project</span>
                    <i className="bi bi-arrow-up-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* 02 — Alternating Editorial Row (Power BI) */}
          {surveyProject && (
            <article className="editorial-project-row">
              <div className="row align-items-center gy-4 gx-lg-5">
                <div className="col-lg-5 order-2 order-lg-1">
                  <div className="project-number-label mb-2">
                    02 / {surveyProject.category}
                  </div>
                  <h3 className="h2 fw-bold mb-3">
                    {surveyProject.title}
                  </h3>
                  <p className="mb-4" style={{ maxWidth: '46ch', opacity: 0.92 }}>
                    Modeled 630 global data professional survey responses in Power BI Desktop comparing average salaries, country distribution, favorite languages, and satisfaction scores.
                  </p>
                  <Link
                    to={`/projects/${surveyProject.slug}`}
                    className="editorial-view-link"
                  >
                    <span>View project</span>
                    <i className="bi bi-arrow-up-right" aria-hidden="true" />
                  </Link>
                </div>

                <div className="col-lg-7 order-1 order-lg-2">
                  <div className="featured-screenshot-mat">
                    <img
                      src={surveyProject.coverImage}
                      alt="Data Professional Survey Breakdown Power BI Dashboard"
                      width="1024"
                      height="624"
                    />
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* Behind the Numbers (Muted Sage) */}
      <section className="behind-numbers-band">
        <div className="editorial-wrap">
          <div className="row align-items-center gy-3 gx-lg-5">
            <div className="col-lg-5">
              <h2 className="section-display-title mb-0">
                Behind the numbers.
              </h2>
            </div>
            <div className="col-lg-7">
              <p className="mb-3" style={{ maxWidth: '58ch', fontSize: '1.08rem' }}>
                I am a Data Analyst with a Bachelor of Computer Applications (BCA) from Gujarat, India. My work focuses on turning messy spreadsheets, relational tables, and raw exports into accurate, readable reports.
              </p>
              <Link to="/about" className="editorial-ink-link">
                <span>More about me</span>
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
