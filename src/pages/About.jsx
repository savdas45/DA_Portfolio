import PageMeta from '../components/common/PageMeta';
import { profile } from '../data/profile';

const CORE_TOOLS = [
  { name: 'Excel', icon: 'bi-file-earmark-spreadsheet' },
  { name: 'SQL / MySQL', icon: 'bi-database' },
  { name: 'Python (Pandas)', icon: 'bi-filetype-py' },
  { name: 'Power BI', icon: 'bi-bar-chart-line' },
  { name: 'Tableau', icon: 'bi-diagram-3' },
  { name: 'Databricks', icon: 'bi-layers' }
];

const CAPABILITIES = [
  'Data Cleaning & Preparation',
  'Exploratory Data Analysis (EDA)',
  'SQL Data Analysis',
  'Dashboard Development',
  'Data Visualization',
  'Business & KPI Analysis',
  'Data Interpretation',
  'Problem-Solving',
  'Attention to Detail',
  'Data Storytelling'
];

export default function About() {
  return (
    <div>
      <PageMeta
        title="About | SavdasMer — Data Analyst"
        description="About SavdasMer: Data Analyst with a Bachelor of Computer Applications (BCA) from Gujarat, India, specializing in Excel, SQL, Python, Power BI, Tableau, and Databricks."
      />

      {/* Top Asymmetric Introduction */}
      <section className="about-hero-band">
        <div className="editorial-wrap">
          <div className="about-top-grid">
            <div>
              <div className="inner-kicker-row mb-2">
                <span>About</span>
                <span className="inner-kicker-line" aria-hidden="true" />
              </div>

              <h1 className="inner-display-lg mb-2" style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4.35rem)' }}>
                A Data Analyst who finds <span className="inner-italic-vermilion">stories</span> in data.
              </h1>

              <svg viewBox="0 0 220 18" width="200" height="16" aria-hidden="true">
                <path d="M 4 12 Q 110 2 212 8" fill="none" stroke="#E5B94E" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>

            <div className="about-bio-col">
              <p className="mb-0" style={{ fontSize: '1.05rem', lineHeight: 1.65 }}>
                I&apos;m a Data Analyst with a strong interest in transforming raw data into meaningful insights. My practical projects focus on cleaning datasets, exploring patterns, querying relational databases, and building clear dashboards that support better decision-making. With a Bachelor of Computer Applications (BCA), I prioritize business understanding, accurate metrics, and clear data storytelling.
              </p>
            </div>

            <div className="d-flex justify-content-lg-end" aria-hidden="true">
              <svg viewBox="0 0 240 165" width="230" height="158">
                <circle cx="115" cy="68" r="52" fill="#E5B94E" />
                <rect x="44" y="120" width="26" height="28" fill="#243D30" />
                <rect x="82" y="100" width="26" height="48" fill="#243D30" />
                <rect x="120" y="78" width="26" height="70" fill="#243D30" />
                <rect x="158" y="48" width="26" height="100" fill="#243D30" />
                <path d="M 32 96 Q 112 72 178 24" fill="none" stroke="#282722" strokeWidth="2.5" />
                <polygon points="182,20 169,23 177,32" fill="#282722" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Forest Green Core Analytics Tools Strip */}
      <section className="about-tools-band" aria-label="Core Analytics Tools">
        <div className="editorial-wrap">
          <div className="about-tools-grid">
            <div className="about-tools-heading">
              Core
              <br />
              Analytics
              <br />
              Tools
            </div>

            <div className="about-tools-items">
              {CORE_TOOLS.map((tool) => (
                <div key={tool.name} className="about-tool-cell">
                  <i className={`bi ${tool.icon} fs-3`} style={{ color: '#F3E9D2' }} aria-hidden="true" />
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contrasting Capabilities & Education Sections */}
      <section className="about-bottom-band">
        <div className="editorial-wrap">
          <div className="about-bottom-grid">
            {/* Analytical Capabilities — Muted Sage */}
            <div className="about-capabilities-box">
              <div className="font-editorial-condensed fw-bold pb-2" style={{ borderBottom: '1px solid #282722', letterSpacing: '0.08em', fontSize: '0.95rem' }}>
                ANALYTICAL CAPABILITIES
              </div>

              <div className="about-capabilities-cols">
                {CAPABILITIES.map((cap) => (
                  <div key={cap} className="about-cap-item">
                    <i className="bi bi-check2 fw-bold" aria-hidden="true" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education — Golden Mustard */}
            <div className="about-education-box">
              <div>
                <div className="font-editorial-condensed fw-bold pb-2 mb-3" style={{ borderBottom: '1px solid #282722', letterSpacing: '0.08em', fontSize: '0.95rem' }}>
                  EDUCATION
                </div>

                <div className="d-flex align-items-start gap-3">
                  <i className="bi bi-mortarboard-fill fs-2" style={{ color: '#282722' }} aria-hidden="true" />
                  <div>
                    <h2 className="h4 fw-bold mb-1">{profile.education.degree}</h2>
                    <div className="small fw-medium">
                      <i className="bi bi-geo-alt-fill me-1" aria-hidden="true" />
                      {profile.education.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-end mt-3" aria-hidden="true">
                <svg viewBox="0 0 180 56" width="160" height="50">
                  <polygon points="10,54 78,18 122,54" fill="#243D30" />
                  <polygon points="90,54 138,8 176,54" fill="#282722" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
