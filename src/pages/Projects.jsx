import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageMeta from '../components/common/PageMeta';
import {
  PROJECT_CATEGORIES,
  getCategoryCounts,
  projects
} from '../data/projects';

const FILTER_DISPLAY_LABELS = {
  'All Projects': 'All',
  Excel: 'Excel',
  'SQL / MySQL': 'SQL / MySQL',
  'Python / Pandas': 'Python',
  'Power BI': 'Power BI',
  Tableau: 'Tableau',
  Databricks: 'Databricks'
};

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category');
  const validInitialCat = PROJECT_CATEGORIES.includes(initialCat) ? initialCat : 'All Projects';

  const [selectedCategory, setSelectedCategory] = useState(validInitialCat);
  const counts = useMemo(() => getCategoryCounts(), []);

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
    if (selectedCategory === 'All Projects') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // Group filtered projects into pairs of 2 (matching the 02 | 03 editorial two-project row layout)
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
        description="A collection of 10 real data analytics projects by SavdasMer across Excel, SQL/MySQL, Python/Pandas, Power BI, Tableau, and Databricks."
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
                A collection of {projects.length} real data analytics projects — from data cleaning and SQL pipelines to exploratory analysis and business dashboards.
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

      {/* Two-Project Editorial Rows (02 | 03 style across all projects) */}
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
                            <h2 className="h4 fw-bold mb-2">{project.title}</h2>
                            <p className="small mb-3" style={{ maxWidth: '52ch' }}>
                              {project.shortDescription}
                            </p>
                          </div>
                          <div>
                            <Link to={`/projects/${project.slug}`} className="inner-view-link">
                              <span>View Project</span>
                              <i className="bi bi-arrow-up-right" aria-hidden="true" />
                            </Link>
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
