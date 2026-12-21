import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageMeta from '../components/common/PageMeta';
import { getProjectBySlug, projects } from '../data/projects';

function HeaderGraphic({ platformType }) {
  if (platformType === 'excel') {
    return (
      <svg viewBox="0 0 240 160" width="220" height="146" aria-hidden="true">
        <circle cx="122" cy="82" r="64" fill="#E5B94E" />
        <rect x="168" y="18" width="16" height="128" transform="skewX(-12)" fill="#243D30" />
        <rect x="194" y="18" width="16" height="128" transform="skewX(-12)" fill="#243D30" />
        <circle cx="72" cy="116" r="24" fill="none" stroke="#282722" strokeWidth="4" />
        <circle cx="136" cy="116" r="24" fill="none" stroke="#282722" strokeWidth="4" />
        <polyline points="72,116 96,82 126,82 136,116" fill="none" stroke="#282722" strokeWidth="3.5" />
        <line x1="96" y1="82" x2="108" y2="116" stroke="#282722" strokeWidth="3" />
        <line x1="108" y1="116" x2="126" y2="82" stroke="#282722" strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 160" width="220" height="146" aria-hidden="true">
      <circle cx="122" cy="80" r="62" fill="#E5B94E" />
      <rect x="64" y="96" width="20" height="40" fill="#243D30" />
      <rect x="92" y="74" width="20" height="62" fill="#243D30" />
      <rect x="120" y="52" width="20" height="84" fill="#C84B31" />
      <rect x="148" y="64" width="20" height="72" fill="#243D30" />
      <line x1="48" y1="138" x2="184" y2="138" stroke="#282722" strokeWidth="3" />
      <rect x="188" y="20" width="14" height="120" transform="skewX(-12)" fill="#243D30" />
    </svg>
  );
}

function CasePrimaryVisual({ project, onEnlarge }) {
  const gallery = project.screenshotGallery || [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedIdx(0);
    setCopied(false);
  }, [project.slug]);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const activeImg = gallery.length > 0 ? gallery[selectedIdx] || gallery[0] : null;
  const isSmallChart =
    activeImg &&
    (activeImg.compact || (project.platformType === 'python' && project.slug.includes('ice-cream')));

  const codeContent = project.sqlScript || project.codeSnippet || project.formulaSnippet;
  const codeHeading = project.sqlScript
    ? 'SQL QUERY & PIPELINE SCRIPT'
    : project.formulaSnippet
      ? 'EXCEL FORMULA LOGIC'
      : 'PYTHON ANALYTICS EXCERPT';

  return (
    <div className="d-flex flex-column gap-4">
      {/* 1. Real Screenshot / Chart Gallery */}
      {activeImg && (
        <div className="d-flex flex-column gap-3">
          <div className={`case-visual-mat${isSmallChart ? ' case-visual-mat--contained' : ''}`}>
            <img
              src={activeImg.src}
              alt={activeImg.caption || project.title}
              width="1600"
              height="900"
            />
          </div>

          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
            <span className="small" style={{ color: 'var(--warm-ink-muted)' }}>
              {activeImg.caption}
            </span>
            <button
              type="button"
              className="inner-btn-outline"
              onClick={() => onEnlarge(activeImg)}
            >
              <i className="bi bi-arrows-fullscreen" aria-hidden="true" />
              <span>Enlarge Image</span>
            </button>
          </div>

          {gallery.length > 1 && (
            <div className="d-flex flex-wrap gap-2">
              {gallery.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`work-filter-btn${idx === selectedIdx ? ' is-active' : ''}`}
                >
                  {project.platformType === 'excel'
                    ? idx === 0
                      ? 'Dashboard'
                      : 'Pivot Tables'
                    : `Chart ${idx + 1}`}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. SQL / Python / Excel Code Excerpt */}
      {codeContent && (
        <div className="case-code-box">
          <div className="case-code-head">
            <span className="font-editorial-condensed fw-bold" style={{ letterSpacing: '0.06em' }}>
              {codeHeading}
            </span>
            <button
              type="button"
              className="inner-btn-mustard"
              style={{ minHeight: '36px', padding: '0.3rem 0.75rem', fontSize: '0.82rem' }}
              onClick={() => handleCopy(codeContent)}
            >
              <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'}`} aria-hidden="true" />
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>
          <pre className="case-code-pre">
            <code>{codeContent}</code>
          </pre>
        </div>
      )}

      {/* 3. Verified Data / Pipeline Output Table */}
      {project.tablePreview && (
        <div>
          {project.tablePreview.caption && (
            <div
              className="font-editorial-condensed fw-bold mb-2 text-uppercase"
              style={{ letterSpacing: '0.05em', fontSize: '0.9rem', color: 'var(--warm-ink)' }}
            >
              {project.tablePreview.caption}
            </div>
          )}
          <div className="case-table-wrap">
            <table className="case-editorial-table">
              <thead>
                <tr>
                  {project.tablePreview.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {project.tablePreview.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, cidx) => (
                      <td key={cidx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. Tableau Workbook Worksheet Structure */}
      {project.platformType === 'tableau' && project.tableauSpec && (
        <div className="d-flex flex-column gap-2">
          <div
            className="font-editorial-condensed fw-bold text-uppercase"
            style={{ letterSpacing: '0.05em', fontSize: '0.9rem', color: 'var(--warm-ink)' }}
          >
            Workbook Worksheet Architecture ({project.tableauSpec.datasource})
          </div>
          <div className="case-table-wrap">
            <table className="case-editorial-table">
              <thead>
                <tr>
                  <th>Sheet</th>
                  <th>View</th>
                  <th>Mark</th>
                  <th>Encoding</th>
                </tr>
              </thead>
              <tbody>
                {project.tableauSpec.worksheets.map((ws) => (
                  <tr key={ws.sheet}>
                    <td>{ws.sheet}</td>
                    <td className="fw-semibold">{ws.name}</td>
                    <td>{ws.marks}</td>
                    <td>{ws.encoding}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = getProjectBySlug(slug);
  const [enlargedImage, setEnlargedImage] = useState(null);

  useEffect(() => {
    setEnlargedImage(null);
  }, [slug]);

  useEffect(() => {
    if (!enlargedImage) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setEnlargedImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enlargedImage]);

  if (!project) {
    return (
      <section className="case-page-band">
        <PageMeta
          title="Project Not Found | SavdasMer"
          description="The requested analytics case study could not be found."
        />
        <div className="editorial-wrap">
          <h1 className="inner-display-lg mb-3">Project not found.</h1>
          <p className="mb-4">No project matched the requested URL.</p>
          <Link to="/projects" className="editorial-btn-vermilion">
            Back to My Work
          </Link>
        </div>
      </section>
    );
  }

  const projectNum = String(projectIndex + 1).padStart(2, '0');
  const findings = project.findings || [];
  const recommendations = project.recommendations || [];
  const objectives = project.projectObjectives || [];
  const aiWorkflow = project.aiWorkflow || [];
  const limitations = project.limitations || [];
  const analyticsMeth = project.analyticsMethodology || {};
  const openReportLink = project.dashboardUrl || project.pdfUrl;
  const downloadResources = (project.resources || []).filter(
    (r) => r.type === 'download' || r.url.includes('/raw/')
  );

  return (
    <div className="case-page-band">
      <PageMeta
        title={`${project.title} | SavdasMer`}
        description={project.shortDescription}
      />

      <div className="editorial-wrap">
        <Link to="/projects" className="case-back-link">
          <i className="bi bi-arrow-left" aria-hidden="true" />
          <span>Back to My Work</span>
        </Link>

        {/* Case Study Header */}
        <header className="case-header-grid">
          <div className="case-big-index">{projectNum}</div>

          <div style={{ minWidth: 0 }}>
            <div className="font-editorial-condensed fw-bold" style={{ letterSpacing: '0.08em', fontSize: '0.95rem' }}>
              {project.category.toUpperCase()}
              {project.domain && project.domain !== project.category ? ` / ${project.domain.toUpperCase()}` : ' / DATA ANALYSIS'}
            </div>
            <h1 className="case-title">{project.title}</h1>
            <p className="case-overview-text">{project.detailedDescription || project.shortDescription}</p>
          </div>

          <div className="d-none d-lg-flex justify-content-end">
            <HeaderGraphic platformType={project.platformType} />
          </div>
        </header>

        {/* Primary Visual + Key Findings & Recommendations */}
        <div className="case-body-grid">
          <div className="case-visual-col">
            <CasePrimaryVisual project={project} onEnlarge={setEnlargedImage} />
          </div>

          <aside className="case-findings-col">
            <h2 className="h2 fw-bold mb-3">Key Findings</h2>

            <div>
              {findings.map((finding, idx) => (
                <div key={idx} className="case-finding-item">
                  <span className="case-finding-badge">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="mb-0" style={{ fontSize: '0.98rem' }}>
                    {finding}
                  </p>
                </div>
              ))}
            </div>

            {recommendations.length > 0 && (
              <div className="mt-4 pt-3" style={{ borderTop: '1.5px solid var(--warm-ink)' }}>
                <h3 className="h4 fw-bold mb-3">Business Recommendations</h3>
                <ul className="case-clean-list mb-0">
                  {recommendations.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-4 pt-3" style={{ borderTop: '1px solid var(--rule-ink)' }}>
              <div
                className="font-editorial-condensed fw-bold mb-2 text-uppercase"
                style={{ letterSpacing: '0.07em', fontSize: '0.88rem', color: 'var(--warm-ink-muted)' }}
              >
                Technology Stack
              </div>
              <p className="mb-0 fw-semibold small" style={{ color: 'var(--warm-ink)' }}>
                {project.tools.join(' · ')}
              </p>
            </div>
          </aside>
        </div>

        {/* Structured Analytical Dossier (Problem, Objectives, Dataset, Methodology, AI Workflow & Limitations) */}
        <section className="case-dossier-band" aria-label="Analytical Methodology and Project Details">
          <div className="case-dossier-grid">
            {/* Business Problem & Objectives */}
            <div className="case-dossier-block">
              <div className="inner-kicker-row mb-2">
                <span>Business Context</span>
                <span className="inner-kicker-line" aria-hidden="true" />
              </div>
              <h2 className="h4 fw-bold mb-2">Business Problem &amp; Objectives</h2>
              <p className="small mb-3" style={{ lineHeight: 1.6 }}>
                {project.businessProblem}
              </p>
              {objectives.length > 0 && (
                <>
                  <div className="font-editorial-condensed fw-bold text-uppercase mb-2" style={{ fontSize: '0.85rem', letterSpacing: '0.06em' }}>
                    Project Objectives
                  </div>
                  <ul className="case-clean-list mb-0">
                    {objectives.map((obj, idx) => (
                      <li key={idx}>{obj}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {/* Dataset Info & Attribution */}
            <div className="case-dossier-block">
              <div className="inner-kicker-row mb-2">
                <span>Data Source</span>
                <span className="inner-kicker-line" aria-hidden="true" />
              </div>
              <h2 className="h4 fw-bold mb-3">Dataset Information &amp; Attribution</h2>
              <dl className="case-meta-dl mb-0">
                <div>
                  <dt>Source Files</dt>
                  <dd>{project.datasetInfo.source}</dd>
                </div>
                {project.datasetInfo.attribution && (
                  <div>
                    <dt>Attribution</dt>
                    <dd>{project.datasetInfo.attribution}</dd>
                  </div>
                )}
                <div>
                  <dt>Scale</dt>
                  <dd>{project.datasetInfo.records} · {project.datasetInfo.columns}</dd>
                </div>
                <div>
                  <dt>Time Period</dt>
                  <dd>{project.datasetInfo.timePeriod}</dd>
                </div>
                <div>
                  <dt>Key Variables</dt>
                  <dd>{(project.datasetInfo.importantVariables || []).join(', ')}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Methodology Steps */}
          <div className="case-methodology-band">
            <div className="inner-kicker-row mb-2">
              <span>Methodology</span>
              <span className="inner-kicker-line" aria-hidden="true" />
            </div>
            <h2 className="h4 fw-bold mb-3">Data Collection, Cleaning &amp; Analytical Execution</h2>

            <div className="case-methodology-cols">
              <div>
                <div className="case-subhead">Data Collection</div>
                <p className="small mb-3" style={{ lineHeight: 1.58 }}>
                  {analyticsMeth.dataCollection || project.datasetInfo.source}
                </p>

                <div className="case-subhead">Data Cleaning &amp; Transformation</div>
                <ul className="case-clean-list mb-0">
                  {(analyticsMeth.dataCleaning || project.dataPreparation || []).map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="case-subhead">Exploratory Data Analysis</div>
                <ul className="case-clean-list mb-3">
                  {(analyticsMeth.eda || project.methodology || []).map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>

                {analyticsMeth.statisticalAnalysis && analyticsMeth.statisticalAnalysis.length > 0 && (
                  <>
                    <div className="case-subhead">Statistical Analysis</div>
                    <ul className="case-clean-list mb-0">
                      {analyticsMeth.statisticalAnalysis.map((stat, i) => (
                        <li key={i}>{stat}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* AI-Assisted Workflow & Project Limitations */}
          {(aiWorkflow.length > 0 || limitations.length > 0) && (
            <div className="case-dossier-grid case-dossier-grid--bottom">
              {aiWorkflow.length > 0 && (
                <div className="case-dossier-block">
                  <div className="inner-kicker-row mb-2">
                    <span>AI-Assisted Workflow</span>
                    <span className="inner-kicker-line" aria-hidden="true" />
                  </div>
                  <h2 className="h5 fw-bold mb-3">Supporting Productivity Tools</h2>
                  <ul className="case-clean-list mb-0">
                    {aiWorkflow.map((item, idx) => (
                      <li key={idx}>
                        <strong>{item.tool}</strong> ({item.usageType}): {item.role}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {limitations.length > 0 && (
                <div className="case-dossier-block">
                  <div className="inner-kicker-row mb-2">
                    <span>Scope &amp; Caveats</span>
                    <span className="inner-kicker-line" aria-hidden="true" />
                  </div>
                  <h2 className="h5 fw-bold mb-3">Project Limitations &amp; Dependencies</h2>
                  <ul className="case-clean-list mb-0">
                    {limitations.map((lim, idx) => (
                      <li key={idx}>{lim}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Project Resources Bar */}
        <div className="case-resources-bar">
          <div className="case-resources-label">Project Resources</div>

          <div className="d-flex flex-wrap align-items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inner-btn-outline"
              >
                <i className="bi bi-github" aria-hidden="true" />
                <span>View on GitHub</span>
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </a>
            )}

            {openReportLink && (
              <a
                href={openReportLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inner-btn-outline"
              >
                <i className="bi bi-bar-chart" aria-hidden="true" />
                <span>{project.dashboardUrl ? 'Open Dashboard' : 'Open Report (.pdf)'}</span>
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </a>
            )}

            {downloadResources.map((res) => (
              <a
                key={res.label}
                href={res.url}
                download={res.type === 'download' ? true : undefined}
                target={res.type === 'download' ? undefined : '_blank'}
                rel={res.type === 'download' ? undefined : 'noopener noreferrer'}
                className="editorial-btn-vermilion"
              >
                <i className={`bi ${res.icon || 'bi-download'}`} aria-hidden="true" />
                <span>{res.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Enlarged Image Lightbox */}
      {enlargedImage && (
        <div
          className="case-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={enlargedImage.caption || project.title}
        >
          <div className="d-flex align-items-center justify-content-between text-white pb-2">
            <span className="small">{enlargedImage.caption || project.title}</span>
            <button
              type="button"
              className="inner-btn-mustard"
              onClick={() => setEnlargedImage(null)}
              aria-label="Close enlarged image"
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
          <div className="case-lightbox-stage">
            <img src={enlargedImage.src} alt={enlargedImage.caption || project.title} />
          </div>
        </div>
      )}
    </div>
  );
}
