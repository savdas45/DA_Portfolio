export const skillCategories = [
  {
    id: 'excel',
    name: 'Microsoft Excel',
    icon: 'bi-file-earmark-spreadsheet',
    description: 'Spreadsheet cleaning, formula-driven feature engineering, PivotTable aggregation, and slicer-controlled workbooks.',
    projectSlugs: ['bike-sales-excel-analysis'],
    skills: [
      'Data Cleaning',
      'Data Transformation',
      'Excel Formulas & Functions (IF)',
      'Duplicate Removal',
      'PivotTables',
      'PivotCharts',
      'Interactive Slicers',
      'Dashboard Development',
      'Data Visualization'
    ]
  },
  {
    id: 'mysql',
    name: 'SQL and MySQL',
    icon: 'bi-database',
    description: 'Structured staging pipelines, deduplication with window functions, string normalization, and relational self-joins.',
    projectSlugs: [
      'global-layoffs-mysql-cleaning',
      'nashville-property-data-quality',
      'global-covid19-data-exploration',
      'global-youtube-creator-performance'
    ],
    skills: [
      'SQL Queries',
      'Staging Tables',
      'Common Table Expressions (CTEs)',
      'Window Functions (ROW_NUMBER, DENSE_RANK, SUM OVER)',
      'Data Filtering',
      'Self-Joins & Joins',
      'Date Parsing (STR_TO_DATE)',
      'SQL Views & Schema Modification',
      'Data Extraction & Cleaning',
      'Relational Databases'
    ]
  },
  {
    id: 'python-pandas',
    name: 'Python and Pandas',
    icon: 'bi-filetype-py',
    description: 'Tabular cleaning, automated REST API extraction, exploratory data analysis, statistical correlation testing, Shiny/Plotly dashboards, and web scraping.',
    projectSlugs: [
      'global-youtube-creator-performance',
      'automated-crypto-market-intelligence',
      'movie-industry-revenue-analysis',
      'us-housing-market-intelligence',
      'ecommerce-price-monitoring-pipeline',
      'world-population-eda-pandas',
      'customer-call-list-pandas-cleaning',
      'us-largest-companies-web-scraping',
      'ice-cream-ratings-matplotlib-visualization'
    ],
    skills: [
      'Python for Data Analysis',
      'Pandas DataFrames & NumPy',
      'REST API Extraction & JSON Normalization',
      'Matplotlib, Seaborn & Plotly',
      'Statistical Correlation & Regression Analysis',
      'Python Shiny Interactive Dashboards',
      'Data Cleaning & Regex',
      'Missing Value Handling',
      'Exploratory Data Analysis (EDA)',
      'Web Scraping (BeautifulSoup & Requests)',
      'CSV & Excel Export'
    ]
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    icon: 'bi-bar-chart-line',
    description: 'Survey data modeling, KPI card tracking, gauge benchmarks, treemaps, and multi-dimensional report design.',
    projectSlugs: ['data-professional-survey-power-bi'],
    skills: [
      'Dashboard Development',
      'Data Visualization',
      'Data Modeling',
      'KPI Reporting',
      'Gauge & Treemap Visuals',
      'Interactive Reports'
    ]
  },
  {
    id: 'tableau',
    name: 'Tableau',
    icon: 'bi-diagram-3',
    description: 'Packaged workbooks combining joined datasets, calculated fields, numeric binning, geographic maps, and filters.',
    projectSlugs: ['seattle-airbnb-tableau-dashboard'],
    skills: [
      'Interactive Dashboards',
      'Data Visualization',
      'Data Storytelling',
      'Calculated Fields & Binning',
      'Multi-Table Joins',
      'Charts and Reports',
      'Geographic Visualization'
    ]
  },
  {
    id: 'databricks',
    name: 'Databricks',
    icon: 'bi-layers',
    description: 'Lakehouse SQL analytics, global dashboard parameter filtering, geospatial plotting, and AI/BI executive reporting.',
    projectSlugs: ['sales-transaction-databricks-dashboard', 'us-emission-databricks-dashboard'],
    skills: [
      'Data Analytics',
      'SQL Analytics',
      'Data Exploration',
      'AI/BI Dashboards',
      'Geospatial & Scatter Reporting',
      'Business Intelligence Reporting'
    ]
  }
];

export const professionalSkills = [
  'Analytical Thinking',
  'Problem-Solving',
  'Attention to Detail',
  'Data Interpretation',
  'Business Understanding',
  'Data Storytelling',
  'Clear Documentation',
  'Data-Driven Decision-Making'
];

export const analyticsTools = [
  { name: 'Microsoft Excel', category: 'Spreadsheets', icon: 'bi-file-earmark-excel' },
  { name: 'MySQL Workbench', category: 'Relational SQL', icon: 'bi-database-gear' },
  { name: 'Jupyter Notebook', category: 'Notebooks', icon: 'bi-journal-code' },
  { name: 'Anaconda', category: 'Python Environment', icon: 'bi-box-seam' },
  { name: 'Power BI Desktop', category: 'Business Intelligence', icon: 'bi-bar-chart-steps' },
  { name: 'Tableau', category: 'Visual Analytics', icon: 'bi-grid-1x2' },
  { name: 'Databricks', category: 'Cloud Analytics', icon: 'bi-clouds' },
  { name: 'GitHub', category: 'Version Control', icon: 'bi-github' }
];
