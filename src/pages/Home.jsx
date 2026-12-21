import { Link } from 'react-router-dom';
import PageMeta from '../components/common/PageMeta';
import { profile } from '../data/profile';
import { getFeaturedProjects, projects } from '../data/projects';

const HERO_COMMUTE_BARS = [
  { label: '0–1 mi', rate: 54.6, peak: false },
  { label: '1–2 mi', rate: 45.6, peak: false },
  { label: '2–5 mi', rate: 58.6, peak: true },
  { label: '5–10 mi', rate: 39.6, peak: false },
  { label: '10+ mi', rate: 29.7, peak: false }
];

const TOOLS_STRIP = [
  { label: 'Excel', category: 'Excel' },
  { label: 'SQL', category: 'SQL' },
  { label: 'Python', category: 'Python' },
  { label: 'Power BI', category: 'Power BI' },
  { label: 'Tableau', category: 'Tableau' },
  { label: 'Databricks', category: 'Databricks' }
];

export default function Home() {
  const featured = getFeaturedProjects();
  const featuredRows = [];
  for (let i = 0; i < featured.length; i += 2) {
    featuredRows.push(featured.slice(i, i + 2));
  }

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

      {/* Selected Work (Forest Green — Clean 2-Column Editorial Index for Six Featured Projects) */}
      <section className="selected-work-band">
        <div className="editorial-wrap">
          <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-3 mb-4">
            <h2 className="section-display-title mb-0">Selected work.</h2>
            <Link to="/projects" className="selected-all-link">
              All {projects.length} projects <i className="bi bi-arrow-up-right" aria-hidden="true" />
            </Link>
          </div>

          <div className="home-selected-list">
            {featuredRows.map((row, rowIdx) => (
              <div key={row[0].id} className="home-selected-row">
                {row.map((project, colIdx) => {
                  const num = String(rowIdx * 2 + colIdx + 1).padStart(2, '0');
                  return (
                    <article key={project.id} className="home-selected-item">
                      <div className="home-selected-num-col">
                        <span className="home-selected-num">{num}</span>
                        <span className="home-selected-cat">{project.category}</span>
                      </div>

                      <div className="home-selected-body">
                        <div>
                          {project.domain && project.domain !== project.category && (
                            <div className="home-selected-domain">
                              {project.domain}
                            </div>
                          )}
                          <h3 className="h4 fw-bold mb-2">{project.title}</h3>
                          <p className="small mb-2" style={{ opacity: 0.9, maxWidth: '52ch' }}>
                            {project.shortDescription}
                          </p>
                          <p className="home-selected-stack mb-3">
                            {project.tools.slice(0, 5).join(' · ')}
                          </p>
                        </div>

                        <div>
                          <Link
                            to={`/projects/${project.slug}`}
                            className="editorial-view-link"
                          >
                            <span>View project</span>
                            <i className="bi bi-arrow-up-right" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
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
