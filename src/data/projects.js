export const PROJECT_CATEGORIES = [
  'All Projects',
  'Excel',
  'SQL / MySQL',
  'Python / Pandas',
  'Power BI',
  'Tableau',
  'Databricks'
];

export const projects = [
  {
    id: 'excel-bike-sales',
    slug: 'bike-sales-excel-analysis',
    title: 'Bike Buyers Sales & Customer Demographics Analysis',
    category: 'Excel',
    platformType: 'excel',
    featured: true,
    order: 1,
    shortDescription:
      'Deduplicated 1,026 customer records to 1,000 clean rows in Excel and built PivotTables, PivotCharts, and a Marital Status slicer analyzing income (₹), commute distance, and age bracket.',
    detailedDescription:
      'An end-to-end Microsoft Excel analytics workbook transforming a raw bike-buyer demographic export into an interactive PivotTable dashboard. After removing 26 duplicate records and standardizing categorical codes, customer purchasing behavior was segmented across gender, income (₹), age brackets, and commute distance with a Marital Status slicer.',
    businessObjective:
      'Identify which customer demographic segments, income tiers, and daily commute distances show the highest bike purchase conversion.',
    businessProblem:
      'Raw customer records contained duplicate entries, abbreviated status codes (M/S, F/M), and continuous ages without segmentation, preventing clear buyer profiling.',
    datasetInfo: {
      source: 'Bike_Sales_Project.xlsx (bike_buyers & Working sheet tabs)',
      records: '1,026 raw rows → 1,000 deduplicated customer records',
      columns: '13 raw columns → 14 analysis columns (added Age-bracket)',
      timePeriod: 'Static customer demographic snapshot',
      importantVariables: [
        'ID',
        'Marital Status',
        'Gender',
        'Income (₹)',
        'Commute Distance',
        'Region',
        'Age / Age-bracket',
        'Purchased Bike'
      ],
      dataTypes: 'Numeric (ID, Income, Children, Cars, Age), Categorical Text, Binary Target (Yes/No)'
    },
    tools: ['Microsoft Excel', 'PivotTables', 'PivotCharts', 'Excel Formulas (IF)', 'Slicers'],
    dataPreparation: [
      'Removed 26 duplicate rows from the raw 1,026-row bike_buyers sheet to produce a clean 1,000-customer Working sheet.',
      'Standardized Marital Status (M/S → Married/Single) and Gender (F/M → Female/Male) for readable PivotTable labels.',
      'Formatted Income values in Indian Rupees (₹) for clean financial comparison.',
      'Engineered an Age-bracket column using a nested IF formula: =IF(L2>54,"Old",IF(L2>=31,"Middel Age",IF(L2<31,"Adolescent","invalid"))).'
    ],
    methodology: [
      'Built three dedicated PivotTables summarizing Average of Income by Gender & Purchased Bike, Count of Purchased Bike by Commute Distance, and Count of Purchased Bike by Age Bracket.',
      'Connected three PivotCharts (Avg. Income per purchase clustered bar with data table, Purchase Per Age-Range line chart, and Customer Commute line chart) onto the Bike Sales Dashboard sheet.',
      'Added an interactive Marital Status slicer (Married / Single) to filter the entire dashboard dynamically.'
    ],
    formulaSnippet: '=IF(L2>54,"Old",IF(L2>=31,"Middel Age",IF(L2<31,"Adolescent","invalid")))',
    visualData: {
      totalCustomers: 1000,
      buyers: 481,
      nonBuyers: 519,
      avgIncomeBuyers: 57963,
      avgIncomeNonBuyers: 54875,
      avgIncomeOverall: 56360,
      commuteBreakdown: [
        { label: '0-1 Miles', yes: 200, no: 166, total: 366, rate: 54.6 },
        { label: '1-2 Miles', yes: 77, no: 92, total: 169, rate: 45.6 },
        { label: '2-5 Miles', yes: 95, no: 67, total: 162, rate: 58.6 },
        { label: '5-10 Miles', yes: 76, no: 116, total: 192, rate: 39.6 },
        { label: '10+ Miles', yes: 33, no: 78, total: 111, rate: 29.7 }
      ],
      ageBreakdown: [
        { label: 'Adolescent (<31)', yes: 39, no: 71, total: 110, rate: 35.5 },
        { label: 'Middle Age (31–54)', yes: 383, no: 318, total: 701, rate: 54.6 },
        { label: 'Old (>54)', yes: 59, no: 130, total: 189, rate: 31.2 }
      ],
      incomeByGender: [
        { gender: 'Female', nonBuyerAvg: 53440, buyerAvg: 55774, overallAvg: 54581 },
        { gender: 'Male', nonBuyerAvg: 56208, buyerAvg: 60124, overallAvg: 58063 }
      ]
    },
    findings: [
      'Across 1,000 deduplicated customers, 481 purchased a bike (48.1%) while 519 did not (51.9%); bike buyers averaged ₹57,963 in income compared with ₹54,875 for non-buyers (Male buyers: ₹60,124 vs. ₹56,208; Female buyers: ₹55,774 vs. ₹53,440).',
      'Customers commuting 2–5 miles recorded the highest purchase conversion rate at 58.6% (95 Yes vs. 67 No), while 0–1 mile commuters accounted for the largest buyer volume (200 Yes, 54.6%), dropping to 29.7% beyond 10 miles.',
      'Middle-aged customers (31–54) generated 383 of all 481 bike purchases (79.6% of buyers, 54.6% conversion), compared with 39 Adolescent buyers and 59 Old buyers.'
    ],
    recommendations: [
      'Prioritize commuter-bike marketing campaigns toward customers living within 0–5 miles of work, where conversion exceeds 54%.',
      'Focus core product messaging and financing bundles on the 31–54 age segment, which drives nearly four out of five purchases.'
    ],
    coverImage: '/images/projects/excel-bike-sales-dashboard.png',
    screenshotGallery: [
      {
        src: '/images/projects/excel-bike-sales-dashboard.png',
        caption: 'Bike Sales Dashboard in Excel with Marital Status slicer, Avg. Income per purchase, Purchase Per Age-Range, and Customer Commute charts'
      },
      {
        src: '/images/projects/excel-bike-sales-pivots.png',
        caption: 'Excel PivotTables summarizing Average Income (₹) and Purchased Bike counts across Gender, Commute Distance, and Age Bracket',
        compact: true
      }
    ],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Excel/Bike_Sales_Project.xlsx',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Excel Workbook (.xlsx)',
        url: '/resources/excel/Bike_Sales_Project.xlsx',
        type: 'download',
        icon: 'bi-file-earmark-excel'
      },
      {
        label: 'View Workbook on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Excel/Bike_Sales_Project.xlsx',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'mysql-layoffs-cleaning',
    slug: 'global-layoffs-mysql-cleaning',
    title: 'Global Tech Layoffs Data Cleaning Pipeline',
    category: 'SQL / MySQL',
    platformType: 'mysql',
    featured: true,
    order: 2,
    shortDescription:
      'Built a production-style MySQL staging and cleaning script using CTEs, ROW_NUMBER() window functions, date parsing, and self-joins to deduplicate and standardize global layoff records.',
    detailedDescription:
      'A structured MySQL data cleaning project designed to prepare raw global layoffs records for reliable downstream exploratory analysis. Using multi-stage staging tables, window-function deduplication, string standardization, type conversion, and self-join null imputation, the script enforces schema integrity without altering raw source records.',
    businessObjective:
      'Produce an accurate, deduplicated, and consistently typed relational table of global corporate layoffs suitable for trend and industry reporting.',
    businessProblem:
      'The raw layoffs table contained duplicate rows, inconsistent industry labels (e.g., Crypto variants), trailing punctuation in country names ("United States."), text-formatted dates, blank industry fields, and uninformative rows missing both layoff count and percentage.',
    datasetInfo: {
      source: 'Layoffs_Project.sql (layoffs relational table)',
      records: 'Staging pipeline transforming raw layoffs table',
      columns: '9 columns: company, location, industry, total_laid_off, percentage_laid_off, date, stage, country, funds_raised_millions',
      timePeriod: 'Multi-year global layoff records (MM/DD/YYYY parsed to SQL DATE)',
      importantVariables: [
        'company',
        'location',
        'industry',
        'total_laid_off',
        'percentage_laid_off',
        'date',
        'stage',
        'country',
        'funds_raised_millions'
      ],
      dataTypes: 'TEXT, INT, and DATE (converted from raw TEXT via STR_TO_DATE)'
    },
    tools: ['MySQL', 'MySQL Workbench', 'SQL CTEs', 'Window Functions (ROW_NUMBER)', 'Self-Joins'],
    dataPreparation: [
      'Created staging tables (layoffs_stagging and layoffs_stagging2) using CREATE TABLE ... LIKE to keep the raw layoffs table untouched.',
      'Identified exact duplicates across all 9 columns using ROW_NUMBER() OVER (PARTITION BY ...) inside a CTE and deleted rows where row_num > 1.',
      'Trimmed leading/trailing whitespace on company names with TRIM(company).',
      'Standardized industry values matching "crypto%" to "crypto" and corrected "United States." to "United States".',
      'Converted string dates ("%m/%d/%Y") to proper SQL DATE values using STR_TO_DATE and ALTER TABLE ... MODIFY.',
      'Converted empty industry strings to NULL, populated missing industry values via a self-join on company (e.g., Airbnb), deleted rows missing both total_laid_off and percentage_laid_off, and dropped the helper row_num column.'
    ],
    methodology: [
      'Stage 1: Raw table duplication into staging tables to ensure non-destructive transformations.',
      'Stage 2: Window-function duplicate detection across full-row partitions.',
      'Stage 3: String trimming, categorical consolidation, and country/date standardization.',
      'Stage 4: Relational self-join null imputation and removal of unanalyzable null-metric rows.'
    ],
    sqlScript: `-- data cleaning 

select * from layoffs ;

create table layoffs_stagging
like layoffs;

insert layoffs_stagging
select * from layoffs;

with duplicate_cte as 
(
select * ,
row_number() over(partition by company,location,industry,total_laid_off,percentage_laid_off,\`date\`,stage,country,
funds_raised_millions) as row_num
from layoffs_stagging  
)
select * from duplicate_cte
where row_num >1;

CREATE TABLE \`layoffs_stagging2\` (
  \`company\` text,
  \`location\` text,
  \`industry\` text,
  \`total_laid_off\` int DEFAULT NULL,
  \`percentage_laid_off\` text,
  \`date\` text,
  \`stage\` text,
  \`country\` text,
  \`funds_raised_millions\` int DEFAULT NULL,
  \`row_num\` int
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

insert into layoffs_stagging2
select * ,
row_number() over(partition by company,location,industry,total_laid_off,percentage_laid_off,\`date\`,stage,country,
funds_raised_millions) as row_num
from layoffs_stagging ;

DELETE
FROM layoffs_stagging2 
WHERE row_num > 1 ;

-- standardization data
update layoffs_stagging2 set company = trim(company);

update layoffs_stagging2 
set industry = 'crypto'
where industry like 'crypto%';

update layoffs_stagging2
set country = 'United States'
where country = 'United States.';

update layoffs_stagging2 
set \`date\` = str_to_date(\`date\`, '%m/%d/%Y') ;

alter table layoffs_stagging2
modify \`date\` date;

update layoffs_stagging2 
set industry = null
where industry = '';

update layoffs_stagging2 t1
join layoffs_stagging2 t2 
  on t1.company = t2.company
set t1.industry = t2.industry
where (t1.industry is null or t1.industry = '')
  and t2.industry is not null;

delete from layoffs_stagging2
where total_laid_off is null
and percentage_laid_off is null;

alter table layoffs_stagging2 
drop column row_num;`,
    findings: [
      'Because MySQL does not allow direct DELETE statements against a CTE containing window functions, creating layoffs_stagging2 with a materialized row_num column provides a reliable deduplication path.',
      'Self-joining layoffs_stagging2 on company successfully recovers missing industry attributes when another record for the same company contains a valid industry.',
      'Converting text dates via STR_TO_DATE before ALTER TABLE MODIFY prevents silent truncation and enables time-series grouping.'
    ],
    recommendations: [
      'Add a downstream analytical view or summary script aggregating cleaned layoffs by year, industry, and funding stage.',
      'Enforce standardized lookup constraints during ingestion to prevent duplicate crypto/country formatting variants.'
    ],
    coverImage: null,
    screenshotGallery: [],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/MySQL/Layoffs_Project.sql',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download SQL Script (.sql)',
        url: '/resources/mysql/Layoffs_Project.sql',
        type: 'download',
        icon: 'bi-filetype-sql'
      },
      {
        label: 'View SQL Script on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/MySQL/Layoffs_Project.sql',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'powerbi-survey',
    slug: 'data-professional-survey-power-bi',
    title: 'Data Professional Survey Breakdown Dashboard',
    category: 'Power BI',
    platformType: 'powerbi',
    featured: true,
    order: 3,
    shortDescription:
      'Modeled 630 global data professional survey responses in Power BI Desktop featuring a Countrywise Treemap, Salary by Profession bar chart, Language stacked column, Gender salary donut, and satisfaction gauges.',
    detailedDescription:
      'A Power BI Desktop business intelligence report built from the 630-respondent Data Professional Survey dataset. The report splits composite "Other (Please Specify):" answers, models average salary values across roles and geographies, and combines KPI cards, a treemap, bar/column charts, a gender donut, and two 0–10 satisfaction gauges.',
    businessObjective:
      'Benchmark compensation, programming language preferences, and workplace satisfaction across data job titles and geographies.',
    businessProblem:
      'Raw survey responses stored salary ranges as text brackets and combined free-text role/language entries with prefixes, requiring cleaning and aggregation before career trends could be compared.',
    datasetInfo: {
      source: 'Survey_Proejct.pbix & Survey Proejct.xlsx (Data Professional Survey)',
      records: '630 survey respondents',
      columns: '28 raw survey columns (Unique ID, Role, Salary Bracket, Industry, Language, Satisfaction Scores, Age, Country, Gender, Education)',
      timePeriod: 'June 2022 survey snapshot',
      importantVariables: [
        'Q1 - Current Role',
        'Q3 - Yearly Salary (USD)',
        'Q5 - Favorite Language',
        'Q6 - Salary & Work/Life Happiness (0–10)',
        'Q9 - Gender',
        'Q10 - Age',
        'Q11 - Country'
      ],
      dataTypes: 'Categorical text, numeric ratings (0–10), age integers, and derived Average Salary numeric field'
    },
    tools: ['Power BI Desktop', 'Microsoft Excel', 'Data Modeling', 'KPI Cards & Gauges', 'Treemap & Bar Visuals'],
    dataPreparation: [
      'Split composite free-text responses (Q1 Role, Q5 Programming Language, Q11 Country) on delimiter ":" to group custom "Other" entries cleanly.',
      'Derived Average Salary numeric values from survey salary bands to power role, country, and gender comparisons.',
      'Validated respondent counts (630 unique surveys) and average age (29.87 years).'
    ],
    methodology: [
      'Combined KPI cards (630 Total Surveys, 29.87 Avg. Age), two 0–10 Gauge visuals (Happy With Salary: 4.27, Happiness IN Work/Life Balance: 5.74), a Countrywise Breakdown Treemap, AVG. Salary By Profession horizontal bar chart, Favorite Programming language stacked column chart, and Average Salary By Gender donut chart.'
    ],
    findings: [
      'Across 630 survey takers (average age 29.87), Work/Life Balance satisfaction scored 5.74 / 10—noticeably higher than Salary satisfaction at 4.27 / 10.',
      'Data Scientist leads AVG. Salary By Profession (above Data Engineer, Data Architect, Other, and Data Analyst), while the overall Average Salary By Gender stands at 53.90 (Female 55.19 vs. Male 53.46).',
      'Python dominates Favorite Programming language with 420+ respondents across roles, followed by R, Other, C/C++, JavaScript, and Java; United States and Canada lead the Countrywise Breakdown treemap ahead of United Kingdom, Other, and India.'
    ],
    recommendations: [
      'Early-career entrants aiming for Data Analyst roles should prioritize Python alongside SQL and BI tools, given Python’s clear preference lead across every job title.',
      'Compare role compensation within country cohorts so regional salary scales do not skew global expectations.'
    ],
    coverImage: '/images/projects/powerbi-survey-dashboard.jpg',
    screenshotGallery: [
      {
        src: '/images/projects/powerbi-survey-dashboard.jpg',
        caption: 'Data Professional Survey Breakdown Power BI report (Treemap, Salary by Profession, Favorite Language, Gender Donut, KPI Cards & Gauges)'
      }
    ],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Power-BI/Survey_Proejct.pbix',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Power BI Report (.pbix)',
        url: '/resources/powerbi/Survey_Proejct.pbix',
        type: 'download',
        icon: 'bi-bar-chart-line'
      },
      {
        label: 'Download Survey Dataset (.xlsx)',
        url: '/resources/powerbi/Survey_Project.xlsx',
        type: 'download',
        icon: 'bi-file-earmark-spreadsheet'
      },
      {
        label: 'View Files on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/tree/main/Power-BI',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'databricks-sales',
    slug: 'sales-transaction-databricks-dashboard',
    title: 'Sales Transaction Analytics Dashboard (Databricks AI/BI)',
    category: 'Databricks',
    platformType: 'databricks',
    featured: true,
    order: 4,
    shortDescription:
      'Designed a Databricks AI/BI Sales Transaction Dashboard tracking product total price rankings, payment method share (Mastercard 34.32%, Amex 33.18%, Visa 32.49%), and daily quantity trends.',
    detailedDescription:
      'A Databricks AI/BI Lakehouse dashboard monitoring sales transactions across product SKUs, payment networks, and daily order volume from May 1 to May 17, 2024. The report includes a global quantity range filter (0 ~ 100) for interactive slice-and-dice analysis inside the Databricks workspace.',
    businessObjective:
      'Monitor top revenue-generating products, payment channel distribution, and daily unit sales trends across the May 2024 sales window.',
    businessProblem:
      'Operational transaction tables needed a unified executive view to compare SKU revenue performance, payment method split, and sudden drops in daily order volume.',
    datasetInfo: {
      source: 'Databricks/Sales Project.pdf (First sales Dashboard / Sales Transaction Dashboard)',
      records: 'Aggregated transactional dataset filtered by quantity: 0 ~ 100',
      columns: 'product, total price, paymentMethod, quantity, date',
      timePeriod: 'May 01, 2024 – May 17, 2024',
      importantVariables: ['product', 'total price', 'paymentMethod', 'quantity', 'date'],
      dataTypes: 'Product & payment strings, currency/numeric totals, date timestamps'
    },
    tools: ['Databricks', 'Databricks AI/BI Dashboards', 'SQL Analytics', 'Global Dashboard Filters'],
    dataPreparation: [
      'Configured a global dashboard filter on transaction quantity (0 ~ 100) to scope order sizes.',
      'Aggregated total price by product and quantity by transaction date in Databricks SQL.'
    ],
    methodology: [
      'Created a horizontal bar chart ranking products by Total Price with a continuous color scale (10.8K–11.5K+).',
      'Built a Payments Breakdown donut chart calculating percentage share across paymentMethod categories.',
      'Plotted a daily Sales Overtime line chart of quantity from May 01, 2024 to May 17, 2024.'
    ],
    findings: [
      'Golden Gate Ginger generated the highest total price (exceeding 11.5K), followed closely by Outback Oatmeal (~11.2K), Austin Almond Biscotti (~11.1K), Tokyo Tidbits (~11.0K), Pearly Pies (~10.8K), and Orchard Oasis (~10.8K).',
      'Payment volume is nearly evenly split across all three card networks: Mastercard (34.32%), Amex (33.18%), and Visa (32.49%).',
      'Daily quantity remained steady between roughly 1,250 and 1,500 units from May 01 through May 16, 2024, before dropping to ~650 on May 17, 2024.'
    ],
    recommendations: [
      'Investigate whether the May 17 quantity drop reflects a partial final-day ingestion cutoff before triggering inventory alerts.',
      'Maintain balanced merchant processing support across Mastercard, Amex, and Visa since each drives roughly one-third of transactions.'
    ],
    coverImage: '/images/projects/databricks-sales-dashboard.png',
    screenshotGallery: [
      {
        src: '/images/projects/databricks-sales-dashboard.png',
        caption: 'Databricks AI/BI Sales Transaction Dashboard (Product Total Price, Payments Breakdown & Sales Overtime)'
      }
    ],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Databricks/Sales%20Project.pdf',
    dashboardUrl: null,
    embedUrl: null,
    pdfUrl: '/resources/databricks/Sales_Project.pdf',
    resources: [
      {
        label: 'Download Dashboard Report (.pdf)',
        url: '/resources/databricks/Sales_Project.pdf',
        type: 'download',
        icon: 'bi-file-earmark-pdf'
      },
      {
        label: 'View PDF on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Databricks/Sales%20Project.pdf',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'databricks-us-emission',
    slug: 'us-emission-databricks-dashboard',
    title: 'United States Emission Breakdown Dashboard (Databricks AI/BI)',
    category: 'Databricks',
    platformType: 'databricks',
    featured: true,
    order: 5,
    shortDescription:
      'Built a multi-visual Databricks AI/BI environmental analytics dashboard comparing U.S. county-level CO2e emissions, top-10 state percentage shares, and per-capita emissions versus population.',
    detailedDescription:
      'A Databricks AI/BI geospatial and quantitative dashboard analyzing United States emissions across states and counties. Combines a U.S. county map, a population vs. per-person emissions scatter plot, a top-10 state share donut chart, and a top-10 county bar ranking in million metric tons of CO2e.',
    businessObjective:
      'Identify the highest-emitting U.S. states and counties and evaluate how total emissions compare against population size and per-capita intensity.',
    businessProblem:
      'Raw county emissions datasets span thousands of localities; stakeholders need clear spatial, per-capita, and absolute rankings to prioritize high-impact regions.',
    datasetInfo: {
      source: 'Databricks/US-Emission_Project.pdf (Emission Dashboard)',
      records: 'U.S. county- and state-level emissions breakdown',
      columns: 'state_abbr, county_state_name, population, emission per person, Total Emission (mton Co2e)',
      timePeriod: 'Cross-sectional U.S. emissions snapshot',
      importantVariables: ['state_abbr', 'county_state_name', 'population', 'emission per person', 'Total Emission'],
      dataTypes: 'Geographic coordinates/regions, numeric population, float per-capita emissions, numeric mton CO2e'
    },
    tools: ['Databricks', 'Databricks AI/BI Dashboards', 'SQL Analytics', 'Geospatial Map Visualization'],
    dataPreparation: [
      'Aggregated county-level emissions into state percentages and ranked top 10 states and top 10 counties by mton CO2e.',
      'Computed per-person emission vs. population pairs to separate high-population hubs from high per-capita outliers.'
    ],
    methodology: [
      'Geospatial map rendered across the United States alongside an Emissions VS Population scatter plot (population up to 10M vs. emission per person 0.5–5.5+).',
      'Donut chart showing top-10 state emission percentages and horizontal bar chart ranking the top 10 counties in mton CO2e.'
    ],
    findings: [
      'Among the top 10 emitting states represented in the breakdown, Texas (20.63%) and Florida (16.47%) lead, followed by Ohio (9.71%), Illinois (9.13%), and Georgia (8.55%).',
      'Maricopa County, AZ (9.81M mton CO2e) and Harris County, TX (9.68M mton CO2e) rank highest among individual counties, followed by Cook County, IL (8.11M) and Miami-Dade County, FL (5.62M).',
      'The Emissions vs. Population scatter plot shows that high-population counties generally cluster at lower per-person emissions (~0.5–2.5), while smaller counties span much higher per-capita emission intensity.'
    ],
    recommendations: [
      'Pair absolute emission reduction targets in top counties (Maricopa, Harris, Cook) with intensity-focused audits in smaller counties showing high per-person emissions.',
      'Add time-series year filters to track year-over-year CO2e reduction progress across Texas and Florida.'
    ],
    coverImage: '/images/projects/databricks-us-emission-dashboard.png',
    screenshotGallery: [
      {
        src: '/images/projects/databricks-us-emission-dashboard.png',
        caption: 'Databricks AI/BI United States Emission Breakdown Dashboard (Map, Scatter, State Donut & County Bar Ranking)'
      }
    ],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Databricks/US-Emission_Project.pdf',
    dashboardUrl: null,
    embedUrl: null,
    pdfUrl: '/resources/databricks/US_Emission_Project.pdf',
    resources: [
      {
        label: 'Download Emission Report (.pdf)',
        url: '/resources/databricks/US_Emission_Project.pdf',
        type: 'download',
        icon: 'bi-file-earmark-pdf'
      },
      {
        label: 'View PDF on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Databricks/US-Emission_Project.pdf',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'python-world-population-eda',
    slug: 'world-population-eda-pandas',
    title: 'World Population Exploratory Data Analysis (Python & Pandas)',
    category: 'Python / Pandas',
    platformType: 'python',
    featured: true,
    order: 6,
    shortDescription:
      'Conducted exploratory data analysis on 234 countries in Pandas, auditing missing values, computing multi-decade correlation heatmaps, and plotting continental population trends from 1970 to 2022.',
    detailedDescription:
      'An exploratory data analysis (EDA) Jupyter Notebook investigating global demographic growth across 234 countries and territories between 1970 and 2022. Using Pandas, Seaborn, and Matplotlib, the analysis audits schema completeness, evaluates inter-decade population correlations, compares continent-level mean population trajectories, and detects extreme country outliers.',
    businessObjective:
      'Understand historical population growth patterns, regional concentration, and feature correlations across global census snapshots (1970–2022).',
    businessProblem:
      'Multi-decade demographic tables contain missing census entries, wide numeric ranges (510 to 1.43B), and mixed data types that must be audited and visualized before modeling or policy analysis.',
    datasetInfo: {
      source: 'EDA_Proejct.ipynb (world_population.csv)',
      records: '234 countries and territories',
      columns: '17 columns (Rank, CCA3, Country, Capital, Continent, 1970–2022 Population, Area km², Density, Growth Rate, World Population Percentage)',
      timePeriod: '1970 – 2022 (8 census intervals)',
      importantVariables: ['Country', 'Continent', '2022 Population', '1970–2020 Population', 'Area (km²)', 'Density (per km²)', 'Growth Rate'],
      dataTypes: '12 float64 columns, 1 int64 column (Rank), 4 string columns'
    },
    tools: ['Python', 'Pandas', 'Seaborn', 'Matplotlib', 'Jupyter Notebook'],
    dataPreparation: [
      'Configured Pandas float formatting (%.2f) for readable inspection of large population numbers.',
      'Ran df.info(), df.describe(), df.isnull().sum(), and df.nunique() to identify missing census records (e.g., 7 missing in 2010/2000 Population, 4 missing in 2022 Population).',
      'Filtered numeric columns (select_dtypes("float")) for clean distribution and boxplot evaluation.'
    ],
    methodology: [
      'Ranked the top 11 countries by 2022 Population using sort_values(by="2022 Population", ascending=False).',
      'Computed numeric correlation matrix (df.corr(numeric_only=True)) and rendered an annotated Seaborn heatmap.',
      'Grouped records by Continent, computed mean historical population across all 8 census years, transposed the result, and plotted regional growth curves.',
      'Generated a wide multi-column boxplot (25x15) to visualize population skewness and outliers.'
    ],
    codeSnippet: `df2 = df.groupby('Continent')[[
    '1970 Population', '1980 Population', '1990 Population', '2000 Population',
    '2010 Population', '2015 Population', '2020 Population', '2022 Population'
]].mean(numeric_only=True).sort_values(by='2022 Population', ascending=False)

sns.heatmap(df.corr(numeric_only=True), annot=True)
df3 = df2.transpose()
df3.plot()`,
    findings: [
      'In 2022, China (1.426B), India (1.417B), and the United States (338.29M) led global rankings; overall country population averaged 34.63M with a median of 5.76M, showing strong right-skew.',
      'Asia recorded both the highest mean country population and the steepest growth from 1970 (43.84M average) to 2022 (96.33M average), more than doubling over 52 years.',
      'Africa’s average country population nearly quadrupled from 6.57M in 1970 to 25.46M in 2022, overtaking Europe (15.06M average in 2022) around 2000.'
    ],
    recommendations: [
      'Use median or log-scaled metrics alongside arithmetic mean when comparing continents so China and India do not dominate Asian country averages.',
      'Impute or flag the 1–7 missing census entries per year column before computing cross-year totals.'
    ],
    coverImage: '/images/projects/eda-continent-population.png',
    screenshotGallery: [
      {
        src: '/images/projects/eda-correlation-heatmap.png',
        caption: 'Seaborn annotated correlation matrix across population years, area, density, and growth rate'
      },
      {
        src: '/images/projects/eda-continent-population.png',
        caption: 'Mean country population trend by continent from 1970 to 2022'
      },
      {
        src: '/images/projects/eda-population-boxplot.png',
        caption: 'Multi-column boxplot highlighting country population scale outliers'
      }
    ],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/EDA_Proejct.ipynb',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Jupyter Notebook (.ipynb)',
        url: '/resources/python/EDA_Project.ipynb',
        type: 'download',
        icon: 'bi-journal-code'
      },
      {
        label: 'View Notebook on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/EDA_Proejct.ipynb',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'tableau-airbnb',
    slug: 'seattle-airbnb-tableau-dashboard',
    title: 'Airbnb Listings & Pricing Dashboard (Tableau)',
    category: 'Tableau',
    platformType: 'tableau',
    featured: false,
    order: 7,
    shortDescription:
      'Combined Seattle Airbnb Listings and Calendar tables in Tableau to analyze average nightly price by bedroom ($96.2–$584.8), distinct listing counts, zipcode price map, and 2016 weekly revenue.',
    detailedDescription:
      'A multi-sheet Tableau Desktop dashboard joining Seattle Airbnb Listings and Calendar tables on an inner join to evaluate bedroom-level nightly pricing, listing inventory concentration, zipcode spatial price distribution, and 2016 weekly calendar revenue growth.',
    businessObjective:
      'Analyze how Airbnb nightly listing prices, inventory supply, and weekly calendar revenue vary across Seattle zipcodes, bedroom counts, and calendar dates.',
    businessProblem:
      'Prospective hosts and market analysts need to combine static property attributes (zipcode, bedrooms, listing IDs) with time-series calendar pricing to identify high-yield neighborhoods and room sizes.',
    datasetInfo: {
      source: 'AirBnb.twbx (Listings+ Tableau Full Project: Listings$ inner-joined with Calendar$)',
      records: 'Packaged Tableau Hyper Extract (2,580+ listings across 1–6 bedrooms)',
      columns: 'id, zipcode, bedrooms, price, price (Calendar), date, latitude, longitude, neighbourhood_cleansed',
      timePeriod: '2016 Calendar Year (Week of Date)',
      importantVariables: ['zipcode', 'bedrooms', 'price', 'price (Calendar)', 'date', 'Latitude / Longitude (generated)'],
      dataTypes: 'Geographic zipcodes/coordinates, integer bedroom counts, currency pricing, weekly calendar dates'
    },
    tools: ['Tableau Desktop', 'Packaged Workbook (.twbx)', 'Multi-Table Inner Join', 'Geographic Mapping'],
    dataPreparation: [
      'Joined Listings$ and Calendar$ tables via an inner join inside Tableau.',
      'Filtered Bedrooms (keeping 6 of 8 bedroom categories: 1 through 6 bedrooms) and aggregated distinct listing IDs and average nightly price.'
    ],
    methodology: [
      'Avg Price Per Bedroom: Bar chart comparing average nightly price from 1 to 6 bedrooms.',
      'ID Per Bedroom: Distinct count of listing IDs broken down by bedroom count.',
      'Price Per Zipcode & Price by Zipcode: Multipolygon Seattle map paired with a ranked zipcode bar chart.',
      'Revenue Per Year: Weekly calendar price trend across 2016 (Jan–Dec).'
    ],
    tableauSpec: {
      dashboardName: 'Airbnb',
      datasource: 'Listings+ (Tableau Full Project) — Inner Join (Listings$ + Calendar$)',
      worksheets: [
        { name: 'Avg Price Per Bedroom', sheet: 'Sheet 4', marks: 'Bar / Automatic', encoding: 'Columns: Bedrooms (1–6) | Rows: Avg. Price ($96.2–$584.8)' },
        { name: 'ID Per Bedroom', sheet: 'Sheet 5', marks: 'Text Table', encoding: 'Rows: Bedrooms | Distinct count of Id (1,811 down to 5)' },
        { name: 'Price Per Zipcode', sheet: 'Sheet 2', marks: 'Multipolygon Map', encoding: 'Seattle zipcode polygons colored & labeled by Avg. Price' },
        { name: 'Price by Zipcode', sheet: 'Sheet 1', marks: 'Bar / Automatic', encoding: 'Columns: Zipcode (98119–98133) | Rows: Avg. Price' },
        { name: 'Revenue Per Year', sheet: 'Sheet 3', marks: 'Line / Automatic', encoding: 'Columns: Week of Date [2016] | Rows: SUM(price (Calendar))' }
      ],
      calculatedFields: []
    },
    findings: [
      'Average nightly price scales steadily with property size: 1-bedroom listings average $96.2, 2-bedroom $175.4, 3-bedroom $249.7, 4-bedroom $315.4, 5-bedroom $450.0, and 6-bedroom $584.8.',
      'Listing supply is heavily concentrated in smaller units: 1-bedroom properties represent 1,811 distinct listings and 2-bedroom units 483, compared with just 20 five-bedroom and 5 six-bedroom listings.',
      'Central/coastal Seattle zipcodes command the highest average nightly rates (led by 98119 above $200, 98101 at $166.9, and 98199 at $151.8 vs. 98125 at $64.7), while 2016 weekly calendar revenue climbs from ~1,000K in January to over 2,100K by December.'
    ],
    recommendations: [
      'Publish the packaged workbook to Tableau Public to enable interactive zipcode and bedroom filtering in the browser.',
      'Evaluate nightly pricing competitiveness in 1-bedroom units (1,811 listings) where supply density is highest.'
    ],
    coverImage: '/images/projects/tableau-airbnb-dashboard.jpg',
    screenshotGallery: [
      {
        src: '/images/projects/tableau-airbnb-dashboard.jpg',
        caption: 'Airbnb Tableau Dashboard (Avg Price Per Bedroom, ID Per Bedroom, Price Per Zipcode Map, Price by Zipcode & 2016 Revenue Trend)'
      }
    ],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Tableau/AirBnb.twbx',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Tableau Workbook (.twbx)',
        url: 'https://github.com/savdas45/Data-Analysis/raw/main/Tableau/AirBnb.twbx',
        type: 'external',
        icon: 'bi-download'
      },
      {
        label: 'View Workbook on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Tableau/AirBnb.twbx',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'python-data-cleaning',
    slug: 'customer-call-list-pandas-cleaning',
    title: 'Customer Call List Data Cleaning Pipeline (Python & Pandas)',
    category: 'Python / Pandas',
    platformType: 'python',
    featured: false,
    order: 8,
    shortDescription:
      'Cleaned a messy 21-row CRM export in Pandas using regex phone formatting, string stripping, address splitting, and outreach eligibility filtering down to 10 callable records.',
    detailedDescription:
      'A practical Python & Pandas data hygiene notebook converting a noisy customer outreach spreadsheet into a standardized, callable CRM list. Every transformation step—from duplicate removal to regex phone normalization and multi-column address parsing—is executed cleanly in Pandas.',
    businessObjective:
      'Deliver an outreach-ready customer call list containing valid, consistently formatted phone numbers and opt-in status.',
    businessProblem:
      'The raw Customer Call List.xlsx contained duplicate rows, an irrelevant column (Not_Useful_Column), punctuation artifacts in last names ("/White", "...Potter", "Flenderson_"), mixed phone delimiters ("123/643/9775", "876|678|3469", "N/a"), unsplit addresses, and Do-Not-Contact flags.',
    datasetInfo: {
      source: 'Data cleaning.ipynb (Customer Call List.xlsx)',
      records: '21 raw rows → 20 deduplicated → 10 callable final records',
      columns: '8 raw columns → 10 cleaned columns (added Street Address, State, Zip Code; dropped Not_Useful_Column)',
      timePeriod: 'Static CRM snapshot',
      importantVariables: ['CustomerID', 'First_Name', 'Last_Name', 'Phone_Number', 'Paying Customer', 'Do_Not_Contact', 'Street Address', 'State', 'Zip Code'],
      dataTypes: 'Integer CustomerID, formatted string columns'
    },
    tools: ['Python', 'Pandas', 'Regex (str.replace)', 'Jupyter Notebook'],
    dataPreparation: [
      'Removed duplicate row (CustomerID 1020 Anakin Skywalker) with df.drop_duplicates() and dropped Not_Useful_Column.',
      'Stripped leading/trailing punctuation ("...", "/", "_") from Last_Name using str.lstrip and str.strip.',
      'Removed non-alphanumeric characters from Phone_Number via regex [^a-zA-Z0-9], formatted valid 10-digit strings as XXX-XXX-XXXX, and cleared nan-- / Na-- artifacts.',
      'Split Address into Street Address, State, and Zip Code using str.split(",", n=2, expand=True).',
      'Standardized Paying Customer and Do_Not_Contact to Y/N, filled missing values with empty strings, dropped rows where Do_Not_Contact == "Y" or Phone_Number == "", and reset the index.'
    ],
    methodology: [
      'Step 1: Structural pruning (duplicates and unused columns).',
      'Step 2: String & regex normalization on names and phone numbers.',
      'Step 3: Column splitting and boolean flag standardization.',
      'Step 4: Business-rule filtering (excluding Do-Not-Contact and unreachable records).'
    ],
    codeSnippet: `df = df.drop_duplicates().drop(columns='Not_Useful_Column')
df["Last_Name"] = df["Last_Name"].str.lstrip('...').str.strip('/_')
df["Phone_Number"] = df["Phone_Number"].str.replace('[^a-zA-Z0-9]', '', regex=True)
df["Phone_Number"] = df["Phone_Number"].apply(lambda x: str(x)[0:3] + '-' + str(x)[3:6] + '-' + str(x)[6:10])
df[["Street Address", "State", "Zip Code"]] = df["Address"].str.split(',', n=2, expand=True)`,
    tablePreview: {
      caption: 'Final Cleaned Callable Customer List (10 records verified from notebook output)',
      headers: ['CustomerID', 'Name', 'Phone_Number', 'Paying', 'Do_Not_Contact', 'Street Address'],
      rows: [
        ['1001', 'Frodo Baggins', '123-545-5421', 'Y', 'N', '123 Shire Lane'],
        ['1005', 'Jon Snow', '876-678-3469', 'Y', 'N', '123 Dragons Road'],
        ['1008', 'Sherlock Holmes', '876-678-3469', 'N', 'N', '98 Clue Drive'],
        ['1010', 'Peter Parker', '123-545-5421', 'Y', 'N', '25th Main Street'],
        ['1013', 'Don Draper', '123-543-2345', 'Y', 'N', '2039 Main Street'],
        ['1014', 'Leslie Knope', '876-678-3469', 'Y', 'N', '343 City Parkway'],
        ['1015', 'Toby Flenderson', '304-762-2467', 'N', 'N', '214 HR Avenue'],
        ['1016', 'Ron Weasley', '123-545-5421', 'N', 'N', '2395 Hogwarts Avenue'],
        ['1017', 'Michael Scott', '123-643-9775', 'Y', 'N', '121 Paper Avenue'],
        ['1020', 'Anakin Skywalker', '876-678-3469', 'Y', 'N', '910 Tatooine Road']
      ]
    },
    findings: [
      'Over half of the raw CRM export (11 of 21 records) was unusable for outbound calling due to duplication, missing phone numbers, or Do-Not-Contact preferences.',
      'Regex normalization unified three incompatible phone formats (hyphens, slashes, pipes, and plain digits) into a single XXX-XXX-XXXX standard.'
    ],
    recommendations: [
      'Replace string-slicing phone formatting with a regex check confirming 10 numeric digits before applying hyphens to avoid generating "nan--" placeholders.',
      'Export the cleaned DataFrame directly to CSV/Excel for CRM re-import.'
    ],
    coverImage: null,
    screenshotGallery: [],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Data%20cleaning.ipynb',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Jupyter Notebook (.ipynb)',
        url: '/resources/python/Data_cleaning.ipynb',
        type: 'download',
        icon: 'bi-journal-code'
      },
      {
        label: 'View Notebook on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Data%20cleaning.ipynb',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'python-web-scraping',
    slug: 'us-largest-companies-web-scraping',
    title: 'Top 100 U.S. Companies by Revenue Web Scraper (Python)',
    category: 'Python / Pandas',
    platformType: 'python',
    featured: false,
    order: 9,
    shortDescription:
      'Scraped the Wikipedia Top 100 U.S. Companies by Revenue table using Requests and BeautifulSoup, parsed 7 structured attributes into Pandas, and exported a clean 100-row CSV dataset.',
    detailedDescription:
      'A Python data collection notebook demonstrating HTML table extraction using Requests and BeautifulSoup, schema validation, row-length guarding, and CSV export with Pandas.',
    businessObjective:
      'Automate extraction of ranked U.S. corporate revenue, growth, workforce size, and headquarters location into a structured CSV ready for analysis.',
    businessProblem:
      'Public web tables require programmatic parsing, whitespace stripping, and header alignment before they can be analyzed in Excel, SQL, or BI tools.',
    datasetInfo: {
      source: 'Web_Scrapping_Project.ipynb (Wikipedia: List of largest companies in the United States by revenue)',
      records: '100 companies (Ranks 1–100)',
      columns: '7 columns: Rank, Name, Industry, Revenue (USD millions), Revenue growth, Employees, Headquarters',
      timePeriod: 'Snapshot at time of Wikipedia scrape',
      importantVariables: ['Rank', 'Name', 'Industry', 'Revenue (USD millions)', 'Revenue growth', 'Employees', 'Headquarters'],
      dataTypes: 'Parsed string fields exported to compny.csv'
    },
    tools: ['Python', 'BeautifulSoup', 'Requests', 'Pandas', 'Jupyter Notebook'],
    dataPreparation: [
      'Configured a custom User-Agent request header and 20-second timeout for reliable HTTP retrieval.',
      'Targeted the exact table element (class_="wikitable sortable") and stripped HTML tags/whitespace from each <td> cell.',
      'Added a column-count guard (if len(ind_row_data) == 7) to ensure row alignment and exported with index=False.'
    ],
    methodology: [
      'Fetched HTML page via requests.get() and parsed DOM with BeautifulSoup.',
      'Extracted table rows 1 through 100, mapped into a 7-column Pandas DataFrame, verified length == 100, and saved to CSV.'
    ],
    codeSnippet: `rows_list = []
for row in column_data[1:101]:
    row_data = row.find_all("td")
    ind_row_data = [data.text.strip() for data in row_data]
    if len(ind_row_data) == 7:
        rows_list.append(ind_row_data)

df = pd.DataFrame(rows_list, columns=columns)
df.to_csv(r'D:\\Data Analytics\\da_py\\compny.csv', index=False)`,
    tablePreview: {
      caption: 'Sample Verified Rows Extracted from Notebook Output (Ranks 1–10 & 96–100)',
      headers: ['Rank', 'Name', 'Industry', 'Revenue ($M)', 'Growth', 'Employees', 'Headquarters'],
      rows: [
        ['1', 'Walmart', 'Retail', '680,985', '5.1%', '2,100,000', 'Bentonville, Arkansas'],
        ['2', 'Amazon', 'Retail and cloud computing', '637,959', '11.0%', '1,556,000', 'Seattle, Washington'],
        ['3', 'UnitedHealth Group', 'Healthcare', '400,278', '7.7%', '400,000', 'Minnetonka, Minnesota'],
        ['4', 'Apple', 'Technology', '391,035', '2.0%', '164,000', 'Cupertino, California'],
        ['5', 'CVS Health', 'Healthcare', '372,809', '4.2%', '259,500', 'Woonsocket, Rhode Island'],
        ['6', 'Berkshire Hathaway', 'Conglomerate', '371,433', '1.9%', '392,400', 'Omaha, Nebraska'],
        ['7', 'Alphabet', 'Technology and cloud computing', '350,018', '13.9%', '183,323', 'Mountain View, California'],
        ['96', 'General Dynamics', 'Aerospace and defense', '47,716', '12.9%', '117,000', 'Reston, Virginia'],
        ['97', 'Coca-Cola', 'Beverage', '47,061', '2.9%', '69,700', 'Atlanta, Georgia'],
        ['100', 'Eli Lilly', 'Pharmaceutical', '—', '—', '—', '—']
      ]
    },
    findings: [
      'Successfully scraped all 100 ranked U.S. companies with 7 clean columns, led by Walmart ($680,985M revenue, 2.1M employees) and Amazon ($637,959M revenue, 1.556M employees).',
      'Collecting rows into a list before constructing the DataFrame avoided duplicate-append bugs encountered in earlier notebook iterations.'
    ],
    recommendations: [
      'Convert Revenue (USD millions), Revenue growth (%), and Employees to numeric dtypes after stripping commas and "%" signs for quantitative ranking and industry aggregation.'
    ],
    coverImage: null,
    screenshotGallery: [],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Web_Scrapping_Project.ipynb',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Jupyter Notebook (.ipynb)',
        url: '/resources/python/Web_Scrapping_Project.ipynb',
        type: 'download',
        icon: 'bi-journal-code'
      },
      {
        label: 'View Notebook on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Web_Scrapping_Project.ipynb',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'python-visualization',
    slug: 'ice-cream-ratings-matplotlib-visualization',
    title: 'Ice Cream Ratings Multi-Chart Exploration (Pandas & Matplotlib)',
    category: 'Python / Pandas',
    platformType: 'python',
    featured: false,
    order: 10,
    shortDescription:
      'Explored daily product ratings (Flavor, Texture, Overall) in Pandas and Matplotlib using 8 chart types—line, stacked bar, horizontal bar, scatter, histogram, boxplot, area, and pie.',
    detailedDescription:
      'A comparative data visualization notebook demonstrating Pandas built-in Matplotlib plotting APIs styled with ggplot on a 7-day Ice Cream Ratings dataset.',
    businessObjective:
      'Compare how different chart geometries represent trends, distributions, correlations, and composition across daily product quality scores.',
    businessProblem:
      'Selecting the right chart type is critical in reporting; plotting the same multi-metric rating table across 8 chart types reveals which encodings clarify versus obscure daily variation.',
    datasetInfo: {
      source: 'Visualization.ipynb (Ice Cream Ratings.csv)',
      records: '7 daily observation records (1/1/2022 – 1/7/2022)',
      columns: '4 columns: Date (index), Flavor Rating, Texture Rating, Overall Rating',
      timePeriod: 'January 1–7, 2022',
      importantVariables: ['Date', 'Flavor Rating', 'Texture Rating', 'Overall Rating'],
      dataTypes: 'Date index, normalized floating-point rating scores (0.0–1.0)'
    },
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter Notebook'],
    dataPreparation: [
      'Indexed the DataFrame by Date (df.set_index("Date")) so all Pandas plots align cleanly along the time axis.',
      'Applied Matplotlib ggplot styling for consistent gridlines and high-contrast series differentiation.'
    ],
    methodology: [
      'Generated 8 distinct chart types directly via df.plot(): line chart, stacked vertical bar, horizontal bar, scatter plot (Texture vs. Overall), histogram (45 bins), boxplot, stacked area chart, and pie chart (Flavor Rating).'
    ],
    codeSnippet: `plt.style.use('ggplot')
df = df.set_index('Date')
df.plot(title='Ice Cream Ratings', xlabel='Daily Rating', ylabel='Scores')
df.plot(kind='scatter', x='Texture Rating', y='Overall Rating', s=600, c='Pink')
df.boxplot()`,
    findings: [
      'Line and boxplot charts provide the clearest view of daily rating swings and spread: Overall Rating has the highest median (~0.60), whereas Texture Rating shows the widest range (~0.04 to ~0.94).',
      'On 1/6/2022, Flavor Rating peaked (~0.88) alongside strong Overall Rating (~0.83), while 1/2/2022 saw high Texture (~0.94) but low Overall Rating (~0.11).'
    ],
    recommendations: [
      'Prefer line charts and boxplots over pie charts when comparing multi-day rating series, since pie slices obscure chronological order.'
    ],
    coverImage: '/images/projects/viz-icecream-line.png',
    screenshotGallery: [
      { src: '/images/projects/viz-icecream-line.png', caption: 'Line plot of Flavor, Texture, and Overall Ratings (1/1/2022–1/7/2022)' },
      { src: '/images/projects/viz-icecream-stacked-bar.png', caption: 'Stacked vertical bar chart comparing daily cumulative ratings' },
      { src: '/images/projects/viz-icecream-scatter.png', caption: 'Scatter plot of Texture Rating vs. Overall Rating' },
      { src: '/images/projects/viz-icecream-boxplot.png', caption: 'Boxplot summarizing median and spread for each rating metric' },
      { src: '/images/projects/viz-icecream-area.png', caption: 'Area plot showing cumulative rating trends over time' },
      { src: '/images/projects/viz-icecream-pie.png', caption: 'Pie chart breakdown of Flavor Rating share by date' }
    ],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Visualization.ipynb',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Jupyter Notebook (.ipynb)',
        url: '/resources/python/Visualization.ipynb',
        type: 'download',
        icon: 'bi-journal-code'
      },
      {
        label: 'View Notebook on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Visualization.ipynb',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  }
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getCategoryCounts() {
  const counts = { 'All Projects': projects.length };
  for (const cat of PROJECT_CATEGORIES.slice(1)) {
    counts[cat] = projects.filter((p) => p.category === cat).length;
  }
  return counts;
}
