import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageMeta from '../components/common/PageMeta';
import {
  CATEGORY_QUERY_ALIASES,
  PROJECT_CATEGORIES,
  getCategoryCounts,
  matchesCategory,
  projects
} from '../data/projects';

const FILTER_DISPLAY_LABELS = {
  'All Projects': 'All',
  'Featured Projects': 'Featured',
  Excel: 'Excel',
  SQL: 'SQL',
  Python: 'Python',
  'Power BI': 'Power BI',
  Tableau: 'Tableau',
  Databricks: 'Databricks',
  Statistics: 'Statistics',
  Automation: 'Automation',
  'Data Engineering': 'Data Engineering',
  'Marketing Analytics': 'Marketing Analytics',
  'Financial Analytics': 'Financial Analytics'
};

function resolveCategoryParam(rawParam) {
  if (!rawParam) return 'All Projects';
  const normalized = CATEGORY_QUERY_ALIASES[rawParam] || rawParam;
  return PROJECT_CATEGORIES.includes(normalized) ? normalized : 'All Projects';
}

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = resolveCategoryParam(searchParams.get('category'));

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const counts = useMemo(() => getCategoryCounts(), []);

  useEffect(() => {
    setSelectedCategory(resolveCategoryParam(searchParams.get('category')));
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All Projects') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const orderedIndexMap = useMemo(() => {
    const map = {};
    projects.forEach((p, idx) => {
      map[p.slug] = String(idx + 1).padStart(2, '0');
    });
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => matchesCategory(p, selectedCategory));
  }, [selectedCategory]);

  // Group filtered projects into pairs of 2 (preserving the 02 | 03 editorial two-project row layout)
  const projectRows = useMemo(() => {
    const rows = [];
    for (let i = 0; i < filteredProjects.length; i += 2) {
      rows.push(filteredProjects.slice(i, i + 2));
    }
    return rows;
  }, [filteredProjects]);

  return (
    <div>
      <PageMeta
        title="My Work | SavdasMer — Data Analyst"
        description={`A collection of ${projects.length} data analytics projects by SavdasMer across Marketing Analytics, Financial Analytics, Data Engineering, Excel, SQL, Python, Power BI, Tableau, and Databricks.`}
      />

      {/* Editorial Work Header */}
      <section className="work-hero-band">
        <div className="editorial-wrap">
          <div className="work-hero-grid">
            <div>
              <div className="inner-kicker-row mb-2">
                <span>Projects</span>
                <span className="inner-kicker-line" aria-hidden="true" />
              </div>
              <h1 className="inner-display-lg mb-0">
                My <span className="inner-italic-vermilion">Work.</span>
              </h1>
              <p className="work-hero-lead">
                A collection of {projects.length} data analytics projects — spanning automated API pipelines, SQL cleaning and exploration, statistical analysis, and business intelligence dashboards.
              </p>
            </div>

            <div className="work-hero-graphic" aria-hidden="true">
              <svg viewBox="0 0 220 130" width="210" height="124">
                <circle cx="155" cy="48" r="38" fill="#E5B94E" />
                <rect x="44" y="88" width="24" height="32" fill="#243D30" />
                <rect x="78" y="68" width="24" height="52" fill="#243D30" />
                <rect x="112" y="48" width="24" height="72" fill="#243D30" />
                <rect x="146" y="28" width="24" height="92" fill="#243D30" />
                <line x1="28" y1="120" x2="188" y2="120" stroke="#282722" strokeWidth="2.5" />
                <path d="M 38 78 Q 92 52 142 18" fill="none" stroke="#282722" strokeWidth="2" />
                <polygon points="145,14 134,17 141,24" fill="#282722" />
              </svg>
            </div>
          </div>

          <div className="work-filter-bar" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              const label = FILTER_DISPLAY_LABELS[cat] || cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat)}
                  className={`work-filter-btn${isActive ? ' is-active' : ''}`}
                >
                  {label} ({counts[cat] || 0})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Two-Project Editorial Rows (01 | 02 style across all projects) */}
      <div className="work-pairs-wrap">
        {projectRows.map((row, rowIdx) => {
          const isSingle = row.length === 1;
          return (
            <section key={row[0].id || rowIdx} className="work-pair-band">
              <div className="editorial-wrap">
                <div className={`work-two-col${isSingle ? ' work-two-col--single' : ''}`}>
                  {row.map((project) => {
                    const num = orderedIndexMap[project.slug];
                    return (
                      <article key={project.id} className="work-split-item">
                        <div className="work-num-block">
                          <span className="work-big-num" style={{ color: '#C84B31' }}>
                            {num}
                          </span>
                          <span className="work-cat-sub">{project.category}</span>
                        </div>

                        <div className="work-entry-body">
                          <div>
                            {project.domain && project.domain !== project.category && (
                              <div className="work-domain-sub">{project.domain}</div>
                            )}
                            <h2 className="h4 fw-bold mb-2">{project.title}</h2>
                            <p className="small mb-2" style={{ maxWidth: '54ch' }}>
                              {project.shortDescription}
                            </p>
                            <p className="work-stack-line mb-3">
                              {project.tools.slice(0, 5).join(' · ')}
                            </p>
                          </div>

                          <div className="d-flex flex-wrap align-items-center gap-3">
                            <Link to={`/projects/${project.slug}`} className="inner-view-link">
                              <span>View Project</span>
                              <i className="bi bi-arrow-up-right" aria-hidden="true" />
                            </Link>

                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="work-secondary-link"
                              >
                                <span>GitHub</span>
                                <i className="bi bi-arrow-up-right" aria-hidden="true" />
                              </a>
                            )}

                            {(project.dashboardUrl || project.pdfUrl) && (
                              <a
                                href={project.dashboardUrl || project.pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="work-secondary-link"
                              >
                                <span>{project.dashboardUrl ? 'Live Dashboard' : 'Report'}</span>
                                <i className="bi bi-arrow-up-right" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
