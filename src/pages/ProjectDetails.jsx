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

  // 1. Real dashboard / notebook / Excel / Power BI / Tableau screenshots
  if (gallery.length > 0) {
    const active = gallery[selectedIdx] || gallery[0];
    const isSmallChart =
      active.compact || (project.platformType === 'python' && project.slug.includes('ice-cream'));

    return (
      <div className="d-flex flex-column gap-3">
        <div className={`case-visual-mat${isSmallChart ? ' case-visual-mat--contained' : ''}`}>
          <img
            src={active.src}
            alt={active.caption || project.title}
            width="1600"
            height="900"
          />
        </div>

        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <span className="small" style={{ color: 'var(--warm-ink-muted)' }}>
            {active.caption}
          </span>
          <button
            type="button"
            className="inner-btn-outline"
            onClick={() => onEnlarge(active)}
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
    );
  }

  // 2. Excel Bike Buyers verified PivotTable charts
  if (project.platformType === 'excel' && project.visualData) {
    const d = project.visualData;
    return (
      <div className="case-visual-mat case-visual-mat--dark">
        <div
          className="text-center fw-bold mb-3 pb-2"
          style={{ color: '#E5B94E', borderBottom: '1px solid rgba(243,233,210,0.2)', fontFamily: 'Fraunces, serif', fontSize: '1.15rem' }}
        >
          Bike Buyers PivotTable Summary (n = {d.totalCustomers.toLocaleString()})
        </div>

        <div className="row g-3">
          <div className="col-md-7">
            <div className="p-3" style={{ border: '1px solid rgba(243,233,210,0.2)' }}>
              <div className="small fw-bold mb-3" style={{ color: '#F3E9D2' }}>
                Purchase Conversion by Commute Distance
              </div>
              <div className="d-flex flex-column gap-2">
                {d.commuteBreakdown.map((row) => (
                  <div key={row.label}>
                    <div className="d-flex justify-content-between small mb-1" style={{ color: '#F3E9D2' }}>
                      <span>{row.label}</span>
                      <span>{row.yes} / {row.total} ({row.rate}%)</span>
                    </div>
                    <div style={{ height: '10px', backgroundColor: 'rgba(243,233,210,0.14)' }}>
                      <div
                        style={{
                          width: `${row.rate}%`,
                          height: '100%',
                          backgroundColor: row.label === '2-5 Miles' ? '#C84B31' : '#E5B94E'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-md-5 d-flex flex-column gap-3">
            <div className="p-3" style={{ border: '1px solid rgba(243,233,210,0.2)' }}>
              <div className="small fw-bold mb-2" style={{ color: '#F3E9D2' }}>
                Buyers by Age Bracket
              </div>
              {d.ageBreakdown.map((age) => (
                <div key={age.label} className="d-flex justify-content-between small py-1" style={{ color: '#D9DCC5' }}>
                  <span>{age.label}</span>
                  <span className="fw-bold" style={{ color: '#F3E9D2' }}>{age.yes} ({age.rate}%)</span>
                </div>
              ))}
            </div>

            <div className="p-3" style={{ border: '1px solid rgba(243,233,210,0.2)' }}>
              <div className="small fw-bold mb-2" style={{ color: '#F3E9D2' }}>
                Average Income (Buyers vs Non-Buyers)
              </div>
              {d.incomeByGender.map((g) => (
                <div key={g.gender} className="d-flex justify-content-between small py-1" style={{ color: '#D9DCC5' }}>
                  <span>{g.gender}</span>
                  <span style={{ color: '#E5B94E' }}>${g.buyerAvg.toLocaleString()} vs ${g.nonBuyerAvg.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Power BI Survey verified breakdown
  if (project.platformType === 'powerbi' && project.visualData) {
    const d = project.visualData;
    const maxSal = Math.max(...d.roles.map((r) => r.avgSalaryK));
    return (
      <div className="case-visual-mat case-visual-mat--dark">
        <div
          className="text-center fw-bold mb-3 pb-2"
          style={{ color: '#E5B94E', borderBottom: '1px solid rgba(243,233,210,0.2)', fontFamily: 'Fraunces, serif', fontSize: '1.15rem' }}
        >
          Data Professional Survey Breakdown (n = {d.totalRespondents})
        </div>

        <div className="row g-3 mb-3">
          <div className="col-6 col-sm-3">
            <div className="p-2 text-center" style={{ border: '1px solid rgba(243,233,210,0.2)' }}>
              <div style={{ fontSize: '0.72rem', color: '#D9DCC5' }}>SURVEYS</div>
              <div className="h4 fw-bold mb-0">{d.totalRespondents}</div>
            </div>
          </div>
          <div className="col-6 col-sm-3">
            <div className="p-2 text-center" style={{ border: '1px solid rgba(243,233,210,0.2)' }}>
              <div style={{ fontSize: '0.72rem', color: '#D9DCC5' }}>AVG AGE</div>
              <div className="h4 fw-bold mb-0">{d.avgAge}</div>
            </div>
          </div>
          <div className="col-6 col-sm-3">
            <div className="p-2 text-center" style={{ border: '1px solid rgba(243,233,210,0.2)' }}>
              <div style={{ fontSize: '0.72rem', color: '#D9DCC5' }}>SALARY SCORE</div>
              <div className="h4 fw-bold mb-0">{d.avgHappinessSalary}/10</div>
            </div>
          </div>
          <div className="col-6 col-sm-3">
            <div className="p-2 text-center" style={{ border: '1px solid rgba(243,233,210,0.2)' }}>
              <div style={{ fontSize: '0.72rem', color: '#D9DCC5' }}>WORK/LIFE</div>
              <div className="h4 fw-bold mb-0" style={{ color: '#E5B94E' }}>{d.avgHappinessWorkLife}/10</div>
            </div>
          </div>
        </div>

        <div className="p-3" style={{ border: '1px solid rgba(243,233,210,0.2)' }}>
          <div className="small fw-bold mb-2" style={{ color: '#F3E9D2' }}>
            Average Midpoint Salary by Role (USD)
          </div>
          {d.roles.map((r) => (
            <div key={r.role} className="mb-2">
              <div className="d-flex justify-content-between small" style={{ color: '#D9DCC5' }}>
                <span>{r.role} ({r.count})</span>
                <span style={{ color: '#F3E9D2' }}>${r.avgSalaryK.toFixed(1)}K</span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'rgba(243,233,210,0.14)' }}>
                <div
                  style={{
                    width: `${(r.avgSalaryK / maxSal) * 100}%`,
                    height: '100%',
                    backgroundColor: r.role === 'Data Analyst' ? '#C84B31' : '#E5B94E'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 4. MySQL SQL script preview
  if (project.platformType === 'mysql' && project.sqlScript) {
    return (
      <div className="case-code-box">
        <div className="case-code-head">
          <span className="font-editorial-condensed fw-bold" style={{ letterSpacing: '0.06em' }}>
            LAYOFFS_PROJECT.SQL
          </span>
          <button
            type="button"
            className="inner-btn-mustard"
            style={{ minHeight: '36px', padding: '0.3rem 0.75rem', fontSize: '0.82rem' }}
            onClick={() => handleCopy(project.sqlScript)}
          >
            <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'}`} aria-hidden="true" />
            <span>{copied ? 'Copied' : 'Copy SQL'}</span>
          </button>
        </div>
        <pre className="case-code-pre">
          <code>{project.sqlScript}</code>
        </pre>
      </div>
    );
  }

  // 5. Python notebook code + output table
  if (project.platformType === 'python') {
    return (
      <div className="d-flex flex-column gap-3">
        {project.codeSnippet && (
          <div className="case-code-box">
            <div className="case-code-head">
              <span className="font-editorial-condensed fw-bold" style={{ letterSpacing: '0.06em' }}>
                PYTHON / PANDAS EXCERPT
              </span>
              <button
                type="button"
                className="inner-btn-mustard"
                style={{ minHeight: '36px', padding: '0.3rem 0.75rem', fontSize: '0.82rem' }}
                onClick={() => handleCopy(project.codeSnippet)}
              >
                <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'}`} aria-hidden="true" />
                <span>{copied ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>
            <pre className="case-code-pre">
              <code>{project.codeSnippet}</code>
            </pre>
          </div>
        )}

        {project.tablePreview && (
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
        )}
      </div>
    );
  }

  // 6. Tableau workbook worksheet & calculated field matrix
  if (project.platformType === 'tableau' && project.tableauSpec) {
    return (
      <div className="d-flex flex-column gap-3">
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

        {project.tableauSpec.calculatedFields?.length > 0 && (
          <div className="case-visual-mat">
            <div className="font-editorial-condensed fw-bold mb-2">CALCULATED FIELDS</div>
            {project.tableauSpec.calculatedFields.map((cf) => (
              <div key={cf.name} className="small py-1 border-top" style={{ borderColor: 'rgba(40,39,34,0.2)' }}>
                <strong>{cf.name}:</strong> <code>{cf.formula}</code>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return null;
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
  const topFindings = (project.findings || []).slice(0, 3);
  const openReportLink = project.dashboardUrl || project.pdfUrl;
  const downloadResources = (project.resources || []).filter((r) => r.type === 'download' || r.url.includes('/raw/'));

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
              {project.category.toUpperCase()} / DATA ANALYSIS
            </div>
            <h1 className="case-title">{project.title}</h1>
            <p className="case-overview-text">{project.shortDescription}</p>
          </div>

          <div className="d-none d-lg-flex justify-content-end">
            <HeaderGraphic platformType={project.platformType} />
          </div>
        </header>

        {/* Visual + Key Findings */}
        <div className="case-body-grid">
          <div className="case-visual-col">
            <CasePrimaryVisual project={project} onEnlarge={setEnlargedImage} />

            {/* Optional Expandable Technical Notes */}
            <details className="case-details-toggle">
              <summary>Data Preparation &amp; Dataset Scope</summary>
              <div className="pt-3 small">
                <p className="mb-2">
                  <strong>Dataset:</strong> {project.datasetInfo.source} ({project.datasetInfo.records})
                </p>
                <p className="mb-2">
                  <strong>Tools:</strong> {project.tools.join(', ')}
                </p>
                <ul className="mb-0 ps-3">
                  {project.dataPreparation.map((step, i) => (
                    <li key={i} className="mb-1">{step}</li>
                  ))}
                </ul>
              </div>
            </details>
          </div>

          <aside className="case-findings-col">
            <h2 className="h2 fw-bold mb-3">Key Findings</h2>

            <div>
              {topFindings.map((finding, idx) => (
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
          </aside>
        </div>

        {/* Project Resources Bar */}
        <div className="case-resources-bar">
          <div className="case-resources-label">Project Resources</div>

          <div className="d-flex flex-wrap align-items-center gap-3">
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

            {downloadResources.slice(0, 1).map((res) => (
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
