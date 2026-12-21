export const PROJECT_CATEGORIES = [
  'All Projects',
  'Featured Projects',
  'Excel',
  'SQL',
  'Python',
  'Power BI',
  'Tableau',
  'Databricks',
  'Statistics',
  'Automation',
  'Data Engineering',
  'Marketing Analytics',
  'Financial Analytics'
];

export const CATEGORY_QUERY_ALIASES = {
  'SQL / MySQL': 'SQL',
  'Python / Pandas': 'Python'
};

export const projects = [
  // =========================================================
  // FEATURED 01–06 (PRIORITIZED FOR DATA ANALYST & BA ROLES)
  // =========================================================
  {
    id: 'youtube-marketing-intelligence',
    slug: 'global-youtube-creator-performance',
    title: 'Global YouTube Creator Performance & Marketing Intelligence',
    domain: 'Marketing Analytics',
    category: 'Marketing Analytics',
    filterTags: [
      'Featured Projects',
      'Python',
      'SQL',
      'Power BI',
      'Statistics',
      'Marketing Analytics'
    ],
    platformType: 'python',
    featured: true,
    order: 1,
    shortDescription:
      'Analyzed 995 global YouTube channels across 28 metrics in Python, MySQL, and Power BI to evaluate creator tiers, category performance, audience reach, and estimated earnings.',
    detailedDescription:
      'A multi-tool Marketing Analytics project built on the Global YouTube Statistics dataset (995 ranked creator channels across 28 attributes). Combines Python/Pandas data validation and correlation profiling with MySQL aggregation queries and Power BI KPI reporting to map category concentration, geographic creator hubs, upload cadence, and recent subscriber momentum.',
    businessObjective:
      'Identify high-reach content categories, regional creator markets, and audience-growth dynamics to guide brand sponsorship and creator marketing strategy.',
    businessProblem:
      'Marketing teams evaluating creator partnerships need structured benchmarks separating raw subscriber volume from engagement reach (video views), recent growth velocity, and geographic concentration, while accounting for missing demographic fields and estimated earnings ranges.',
    projectObjectives: [
      'Audit and clean 995 creator records across 28 fields, handling missing country, category, and 30-day growth entries.',
      'Compare subscriber counts, cumulative video views, and estimated earnings bounds across content categories and countries.',
      'Quantify the statistical relationship between audience reach (subscribers) and total video views.',
      'Structure SQL views and Power BI visuals for campaign targeting and creator segmentation.'
    ],
    datasetInfo: {
      source: 'Global YouTube Statistics.csv',
      attribution: 'Global YouTube Statistics dataset (compiled channel rankings and country socio-economic context)',
      records: '995 YouTube creator channels',
      columns: '28 columns including rank, Youtuber, subscribers, video views, category, uploads, Country, earnings ranges, and 30-day growth',
      timePeriod: 'Channel rankings snapshot with trailing 30-day views and subscriber growth',
      importantVariables: [
        'Youtuber',
        'subscribers',
        'video views',
        'category',
        'Country',
        'uploads',
        'lowest_yearly_earnings / highest_yearly_earnings',
        'subscribers_for_last_30_days',
        'video_views_for_the_last_30_days'
      ],
      dataTypes: 'Numeric counts & estimates (int/float), categorical labels (category, channel_type, Country), and geographic coordinates'
    },
    tools: ['Python', 'Pandas', 'MySQL', 'Power BI', 'Statistical Analysis'],
    analyticsMethodology: {
      dataCollection:
        'Ingested Global YouTube Statistics.csv (995 rows × 28 columns) with Latin-1 character encoding handling for international channel titles.',
      dataCleaning: [
        'Profiled null distributions across all 28 columns, identifying 337 missing entries in subscribers_for_last_30_days, 123 in macro/geo fields, 122 in Country, 46 in category, and 30 in channel_type.',
        'Isolated anomalous platform utility channels with zero cumulative video views (e.g., YouTube Movies showing 170M subscribers and 0 views) from active creator benchmarks.',
        'Standardized country and category groupings and preserved lower/upper monthly and yearly earnings bounds rather than collapsing ranges.'
      ],
      eda: [
        'Computed category distributions and market concentration across Entertainment, Music, People & Blogs, Gaming, and Comedy.',
        'Ranked creator density by Country and compared upload volume against cumulative view efficiency.',
        'Segmented top channels by trailing 30-day subscriber and view velocity to distinguish legacy giants from fast-rising creators.'
      ],
      statisticalAnalysis: [
        'Evaluated skewness across subscribers (median 17.7M vs. max 245M) and estimated highest yearly earnings (median $2.6M vs. max $163.4M).',
        'Measured Pearson correlation between subscribers and cumulative video views (r = 0.751) across ranked channels.'
      ]
    },
    dataPreparation: [
      'Audited missingness across category (46 nulls), Country (122 nulls), and trailing 30-day metrics (337 nulls) before aggregation.',
      'Handled non-UTF8 creator titles with explicit encoding normalization.',
      'Separated lowest and highest estimated earnings bounds from verified creator payouts.'
    ],
    methodology: [
      'Step 1: Python & Pandas schema validation, missing-value audit, and outlier inspection.',
      'Step 2: Relational MySQL schema and SQL views ranking top categories, countries, and creator tiers.',
      'Step 3: Power BI marketing dashboard layout connecting category filters, geographic distribution, and earnings bands.'
    ],
    codeSnippet: `import pandas as pd

df = pd.read_csv("Global_YouTube_Statistics.csv", encoding="latin1")
df_clean = df.dropna(subset=["category", "Country"]).copy()

category_summary = (
    df_clean.groupby("category")
    .agg(
        channels=("Youtuber", "count"),
        median_subs=("subscribers", "median"),
        median_views=("video views", "median"),
        median_high_est_earnings=("highest_yearly_earnings", "median"),
    )
    .sort_values("channels", ascending=False)
)`,
    tablePreview: {
      caption: 'Verified Category Breakdown from Global YouTube Statistics.csv (Top 5 Categories)',
      headers: ['Category', 'Channels', 'Sample Leading Channel', 'Dataset Role'],
      rows: [
        ['Entertainment', '241', 'MrBeast (166M subs)', 'Largest category share (24.2% of 995)'],
        ['Music', '202', 'T-Series (245M subs)', 'Highest cumulative view leaders'],
        ['People & Blogs', '132', 'Like Nastya / Vlad & Niki', 'High-volume family & lifestyle reach'],
        ['Gaming', '94', 'PewDiePie / Fernanfloo', 'High upload cadence creator tier'],
        ['Comedy', '69', 'JuegaGerman / Felipe Neto', 'Regional creator engagement hub']
      ]
    },
    findings: [
      'Across 995 ranked YouTube channels, Entertainment (241 channels) and Music (202 channels) together account for 44.5% of the entire leaderboard, ahead of People & Blogs (132), Gaming (94), and Comedy (69).',
      'Creator concentration is led heavily by the United States (313 channels) and India (168 channels), followed by Brazil (62), the United Kingdom (43), and Mexico (33), with 122 channels missing country attribution.',
      'Subscriber count shows a strong positive correlation with cumulative video views (Pearson r = 0.751); median creator reach is 17.7M subscribers (max 245M for T-Series), and median estimated upper yearly earnings is $2.60M.'
    ],
    recommendations: [
      'Use median benchmarks and category-level views per upload alongside raw subscriber counts when shortlisting channels for brand sponsorships, because extreme top-tier outliers skew averages upward.',
      'Pair US and India creator outreach with localized Portuguese/Spanish campaigns in Brazil and Mexico, where creator representation ranks inside the global top five.',
      'Filter out zero-view platform utility records and missing-category entries during automated SQL/BI refreshes so campaign KPI cards remain accurate.'
    ],
    aiWorkflow: [
      {
        tool: 'Julius AI / Hex',
        usageType: 'Exploratory Workflow Support',
        role: 'Data profiling and rapid validation of multi-column skewness and correlation checks.'
      },
      {
        tool: 'Power BI Copilot & Perplexity',
        usageType: 'Optional / Workflow Tool',
        role: 'Market context checks and DAX KPI measure drafting during dashboard design.'
      }
    ],
    limitations: [
      'Estimated monthly and yearly earnings figures represent modeled SocialBlade-style estimate bounds rather than verified creator ad revenue or sponsorship income.',
      'Trailing 30-day subscriber growth is missing for 337 of 995 channels (33.9%), and Country attribution is missing for 122 channels (12.3%), limiting full-sample geographic generalization.'
    ],
    coverImage: null,
    screenshotGallery: [],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Global_YouTube_Statistics.csv',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download YouTube Dataset (.csv)',
        url: '/resources/datasets/Global_YouTube_Statistics.csv',
        type: 'download',
        icon: 'bi-filetype-csv'
      },
      {
        label: 'View Dataset on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Global_YouTube_Statistics.csv',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'crypto-api-databricks-pipeline',
    slug: 'automated-crypto-market-intelligence',
    title: 'Automated Cryptocurrency Market Intelligence Pipeline',
    domain: 'Financial Analytics & Data Engineering',
    category: 'Data Engineering',
    filterTags: [
      'Featured Projects',
      'Python',
      'SQL',
      'Databricks',
      'Automation',
      'Data Engineering',
      'Financial Analytics'
    ],
    platformType: 'python',
    featured: true,
    order: 2,
    shortDescription:
      'Built an automated Python REST API ingestion workflow extracting top cryptocurrency listings from CoinMarketCap, normalizing nested JSON payloads into timestamped historical tables designed for Databricks Delta Lake.',
    detailedDescription:
      'A financial data engineering and time-series analytics project built around Automate API Extraction + Appending Data + Extra -- Project.ipynb. Extracts live cryptocurrency market metrics from the CoinMarketCap Pro API, normalizes nested JSON quotes into tabular records with execution timestamps, removes exposed secrets in favor of environment variables, and structures multi-horizon volatility tracking (1h to 90d) for Delta Lake storage and Databricks AI/BI reporting.',
    businessObjective:
      'Automate recurring market snapshot ingestion so analysts can track price trajectories, market capitalization rankings, and short- vs. medium-term volatility without manual downloads.',
    businessProblem:
      'Public crypto dashboards show point-in-time snapshots without preserving historical interval deltas, while raw API responses arrive as deeply nested JSON objects requiring schema flattening and credential hygiene.',
    projectObjectives: [
      'Connect cleanly to the CoinMarketCap Pro /v1/cryptocurrency/listings/latest endpoint using environment-managed credentials.',
      'Flatten nested JSON fields (quote.USD.price, percent changes, market cap) using pd.json_normalize and append UTC timestamps.',
      'Aggregate coin-level return trajectories across 1h, 24h, 7d, 30d, 60d, and 90d horizons and plot price trends in Seaborn.',
      'Map the ingestion schema for incremental Delta Lake persistence, deduplication, and Databricks AI/BI dashboarding.'
    ],
    datasetInfo: {
      source: 'Automate API Extraction + Appending Data + Extra -- Project.ipynb',
      attribution: 'CoinMarketCap Pro API (/v1/cryptocurrency/listings/latest) top 15 market-cap assets per poll',
      records: 'Top 15 cryptocurrency listings per scheduled API poll (looped time-series snapshots)',
      columns: 'Flattened JSON schema covering id, name, symbol, cmc_rank, circulating_supply, quote.USD.price, market_cap, volume_24h, and 1h–90d % changes',
      timePeriod: '60-second polling intervals across multi-horizon return windows (1h, 24h, 7d, 30d, 60d, 90d)',
      importantVariables: [
        'name / symbol',
        'quote.USD.price',
        'quote.USD.market_cap',
        'quote.USD.percent_change_1h..90d',
        'timestamp'
      ],
      dataTypes: 'JSON nested payloads normalized to float64 USD metrics, strings, and datetime timestamps'
    },
    tools: ['Python', 'REST API', 'Pandas', 'Seaborn', 'SQL', 'Databricks', 'Delta Lake'],
    analyticsMethodology: {
      dataCollection:
        'Configured an HTTP Session with Accept: application/json and environment-injected X-CMC_PRO_API_KEY headers querying top 15 USD listings every 60 seconds with exception handling (ConnectionError, Timeout, TooManyRedirects).',
      dataCleaning: [
        'Removed the hardcoded CoinMarketCap API key discovered during security review and replaced it with os.environ.get("CMC_PRO_API_KEY") plus relative CSV persistence paths.',
        'Replaced scientific notation with fixed 5-decimal float formatting (%.5f) for accurate micro-cap price inspection.',
        'Normalized nested quote keys via pd.json_normalize(data["data"]) and standardized interval labels (24h, 7d, 30d, 60d, 90d).'
      ],
      eda: [
        'Reshaped coin-level multi-window returns via .groupby("name").mean() and .stack() for cross-asset momentum comparison.',
        'Isolated Bitcoin intraday price movement (df.query("name == \'Bitcoin\'")) plotted across poll timestamps.'
      ],
      statisticalAnalysis: [
        'Multi-horizon return comparison across 6 time horizons (1h through 90d) using categorical point plots and time-series line plots.'
      ]
    },
    dataPreparation: [
      'Sanitized the source notebook to eliminate hardcoded API keys and user-specific Windows C:\\ file paths.',
      'Structured timestamped append logic with header-aware CSV creation and Delta-ready schema normalization.'
    ],
    methodology: [
      'Extract: Session-based REST API retrieval with timeout/redirect guards.',
      'Transform: pd.json_normalize flattening, timestamp injection, and stacked horizon reshaping.',
      'Architect: Designed Bronze-to-Silver Delta Lake table structure (asset + timestamp composite deduplication key) and Databricks AI/BI SQL layer.'
    ],
    codeSnippet: `import os
import json
import pandas as pd
from requests import Session

url = "https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest"
headers = {
    "Accepts": "application/json",
    "X-CMC_PRO_API_KEY": os.environ.get("CMC_PRO_API_KEY", ""),
}

session = Session()
session.headers.update(headers)
response = session.get(url, params={"start": "1", "limit": "15", "convert": "USD"}, timeout=20)
payload = json.loads(response.text)

df = pd.json_normalize(payload["data"])
df["timestamp"] = pd.Timestamp.utcnow()`,
    tablePreview: {
      caption: 'Pipeline Stages & Transformed Output Metrics (from Sanitized Notebook)',
      headers: ['Pipeline Stage', 'Implementation', 'Key Output Fields'],
      rows: [
        ['API Ingestion', 'requests.Session + env-injected API key', 'Top 15 crypto assets JSON payload'],
        ['JSON Normalization', 'pd.json_normalize(data["data"]) + UTC timestamp', 'Flattened quote.USD.price & market_cap'],
        ['Multi-Horizon Reshape', 'groupby("name").mean().stack() across 6 windows', '1h, 24h, 7d, 30d, 60d, 90d % changes'],
        ['Delta Lake Design', 'Asset-timestamp merge schema + SQL AI/BI metrics', 'Time-series tracking & volatility feeds']
      ]
    },
    findings: [
      'Replacing nested API JSON dictionaries with pd.json_normalize and stacking all six percentage-change windows (1h, 24h, 7d, 30d, 60d, 90d) yields a tidy 90-row analytical table across the top 15 tracked cryptocurrencies.',
      'Security inspection identified a hardcoded CoinMarketCap API key and local Windows paths in the original notebook; refactoring to os.environ.get("CMC_PRO_API_KEY") and relative paths makes the ingestion script safe for version control and automated jobs.',
      'Appending UTC execution timestamps on each 60-second poll enables direct time-series charting (e.g., Bitcoin USD spot movement) and serves as the deduplication key for downstream Delta Lake tables.'
    ],
    recommendations: [
      'Deploy the sanitized ingestion function as a scheduled Databricks Workflow or cron job writing append-only Bronze JSON/Parquet batches into a deduplicated Silver Delta table keyed on (id, timestamp).',
      'Upgrade deprecated DataFrame.append calls from older Pandas versions to pd.concat([df, df2], ignore_index=True) before running in modern Python 3.11+ environments.'
    ],
    aiWorkflow: [
      {
        tool: 'GitHub Copilot & Databricks Genie',
        usageType: 'Optional / Workflow Tool',
        role: 'Assisted refactoring hardcoded API headers to environment-variable patterns and outlining SQL KPI queries for Databricks AI/BI.'
      },
      {
        tool: 'Claude',
        usageType: 'Documentation & Code Review',
        role: 'Pipeline documentation structuring and security/deprecation audit notes.'
      }
    ],
    limitations: [
      'Interactive Databricks cluster scheduling and live Databricks AI/BI dashboard execution are architected extensions beyond the standalone Python extraction notebook verified on disk.',
      'The CoinMarketCap Pro endpoint requires an active CMC_PRO_API_KEY environment variable and obeys plan-specific rate limits.'
    ],
    coverImage: null,
    screenshotGallery: [],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Automate_API_Extraction_Crypto_Pipeline.ipynb',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Sanitized Notebook (.ipynb)',
        url: '/resources/python/crypto_api_pipeline_sanitized.ipynb',
        type: 'download',
        icon: 'bi-journal-code'
      },
      {
        label: 'View Notebook on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Automate_API_Extraction_Crypto_Pipeline.ipynb',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'mysql-layoffs-cleaning',
    slug: 'global-layoffs-mysql-cleaning',
    title: 'Global Workforce Layoffs & Industry Trend Analysis',
    domain: 'Workforce & Business Analytics',
    category: 'SQL',
    filterTags: ['Featured Projects', 'SQL'],
    platformType: 'mysql',
    featured: true,
    order: 3,
    shortDescription:
      'Upgraded the MySQL layoffs pipeline from full-row CTE/window-function deduplication and self-join cleaning to multi-year EDA covering rolling monthly totals, DENSE_RANK() company rankings, and country/industry totals.',
    detailedDescription:
      'An end-to-end MySQL data cleaning and exploratory trend analysis project across 2,361 global corporate layoff records. Combines the completed non-destructive staging pipeline (Layoffs_Project.sql) with full SQL exploratory trend queries (Layoffs_EDA.sql) ranking top companies per year via DENSE_RANK(), calculating cumulative rolling monthly layoffs, and comparing industries, countries, and funding stages.',
    businessObjective:
      'Ensure accurate workforce reduction records through staging deduplication and quantify which industries, countries, and years experienced peak corporate layoffs.',
    businessProblem:
      'Raw global layoff records suffered from duplicate rows, inconsistent crypto industry labels, trailing punctuation in "United States.", string dates, and missing industry fields—requiring rigorous cleaning before rolling trends or company rankings could be trusted.',
    projectObjectives: [
      'Separate completed cleaning steps (staging tables, ROW_NUMBER deduplication, STR_TO_DATE typing, self-join imputation) cleanly from exploratory trend analysis.',
      'Rank the hardest-hit industries, countries, locations, and funding stages across 2,361 global layoff records.',
      'Build multi-CTE window-function queries for top-3 companies by year (DENSE_RANK) and cumulative rolling monthly layoff totals.'
    ],
    datasetInfo: {
      source: 'Layoffs_Project.sql, Layoffs_EDA.sql & layoffs.csv',
      attribution: 'Global Tech Layoffs relational dataset (AlexTheAnalyst Portfolio / Data-Analysis MySQL project)',
      records: '2,361 raw layoff event records across global firms',
      columns: '9 columns: company, location, industry, total_laid_off, percentage_laid_off, date, stage, country, funds_raised_millions',
      timePeriod: '2020 – 2023 global corporate layoff tracking window',
      importantVariables: [
        'company',
        'industry',
        'country',
        'total_laid_off',
        'percentage_laid_off',
        'date',
        'stage',
        'funds_raised_millions'
      ],
      dataTypes: 'TEXT/VARCHAR categorical fields, INT layoff & funding counts, FLOAT/TEXT percentages, SQL DATE'
    },
    tools: ['MySQL', 'MySQL Workbench', 'SQL CTEs', 'Window Functions (ROW_NUMBER, DENSE_RANK, SUM OVER)', 'Self-Joins'],
    analyticsMethodology: {
      dataCollection:
        'Loaded layoffs.csv (2,361 rows × 9 columns) into MySQL and isolated raw source rows inside staging tables (layoffs_stagging / layoffs_stagging2).',
      dataCleaning: [
        'Completed: Created staging tables using CREATE TABLE ... LIKE and detected full-row duplicates via ROW_NUMBER() OVER (PARTITION BY all 9 columns).',
        'Completed: Trimmed company whitespace, consolidated "crypto%" industry variants, stripped trailing periods on "United States.", parsed "%m/%d/%Y" text to DATE, self-joined on company to impute missing industries, and dropped rows null on both layoff metrics.'
      ],
      eda: [
        'Completed SQL EDA: Aggregated total_laid_off across country, industry, location, stage, and YEAR(date), plus inspected 100% closures (percentage_laid_off = 1) sorted by funds_raised_millions.',
        'Completed SQL EDA: Calculated monthly layoff totals via SUBSTRING(date, 1, 7) and cumulative rolling totals using SUM(total_laid_off) OVER (ORDER BY dates ASC).',
        'Completed SQL EDA: Ranked top 3 companies per year using chained CTEs (Company_Year -> Company_Year_Rank) with DENSE_RANK() OVER (PARTITION BY years ORDER BY total_laid_off DESC).'
      ],
      statisticalAnalysis: null
    },
    dataPreparation: [
      'Completed: Staging deduplication via materialized row_num column, TRIM, industry/country normalization, STR_TO_DATE conversion, and company self-join.',
      'Extended Analysis: Verified aggregate totals against the 2,361-row source table to ground SQL ranking outputs.'
    ],
    methodology: [
      'Part A — Completed Data Cleaning: Non-destructive staging, deduplication, standardization, and null handling.',
      'Part B — Completed SQL Trend Analysis: Group-by summaries, cumulative rolling monthly sums, and yearly DENSE_RANK() company leaderboards.'
    ],
    sqlScript: `-- PART 1: COMPLETED DATA CLEANING (Layoffs_Project.sql)
with duplicate_cte as (
  select *,
    row_number() over(partition by company, location, industry, total_laid_off,
      percentage_laid_off, \`date\`, stage, country, funds_raised_millions) as row_num
  from layoffs_stagging
)
select * from duplicate_cte where row_num > 1;

update layoffs_stagging2 t1
join layoffs_stagging2 t2 on t1.company = t2.company
set t1.industry = t2.industry
where (t1.industry is null or t1.industry = '') and t2.industry is not null;

-- PART 2: EXPLORATORY TREND ANALYSIS (Layoffs_EDA.sql)
WITH Company_Year AS (
  SELECT company, YEAR(date) AS years, SUM(total_laid_off) AS total_laid_off
  FROM layoffs_staging2
  GROUP BY company, YEAR(date)
),
Company_Year_Rank AS (
  SELECT company, years, total_laid_off,
         DENSE_RANK() OVER (PARTITION BY years ORDER BY total_laid_off DESC) AS ranking
  FROM Company_Year
)
SELECT company, years, total_laid_off, ranking
FROM Company_Year_Rank
WHERE ranking <= 3 AND years IS NOT NULL
ORDER BY years ASC, total_laid_off DESC;

WITH DATE_CTE AS (
  SELECT SUBSTRING(date, 1, 7) AS dates, SUM(total_laid_off) AS total_laid_off
  FROM layoffs_staging2
  GROUP BY dates
)
SELECT dates, SUM(total_laid_off) OVER (ORDER BY dates ASC) AS rolling_total_layoffs
FROM DATE_CTE
ORDER BY dates ASC;`,
    tablePreview: {
      caption: 'Verified Layoff Totals from layoffs.csv (Top Industries, Countries & Companies)',
      headers: ['Dimension', 'Top 1', 'Top 2', 'Top 3'],
      rows: [
        ['Country (Laid Off)', 'United States (256,474)', 'India (35,993)', 'Netherlands (17,220)'],
        ['Industry (Laid Off)', 'Consumer (46,682)', 'Retail (43,613)', 'Other (36,289) / Transport (31,998)'],
        ['Company (Total)', 'Amazon (18,150)', 'Google (12,000)', 'Meta (11,000) / Salesforce (10,090)']
      ]
    },
    findings: [
      'Geographic concentration is overwhelmingly skewed toward the United States (256,474 total laid off across events), followed by India (35,993), the Netherlands (17,220), Sweden (11,264), and Brazil (10,691).',
      'At the sector and company level, Consumer (46,682) and Retail (43,613) lead total workforce reductions ahead of Transportation (31,998) and Finance (28,344), while Amazon (18,150), Google (12,000), Meta (11,000), Salesforce (10,090), and Microsoft (10,000) record the largest cumulative company totals.',
      'Combining materialized staging deduplication (Layoffs_Project.sql) with multi-CTE DENSE_RANK() and rolling monthly SUM() OVER queries (Layoffs_EDA.sql) isolates annual leadership shifts cleanly without double-counting duplicate records.'
    ],
    recommendations: [
      'Add weighted headcount or firm-size denominators before inferring sector risk, since large consumer/retail employers report higher absolute headcount cuts than smaller startups.',
      'Maintain staging-table checksums and date-format validation before running rolling window sums so partial or NULL-date records do not create an ungrouped NULL month bucket.'
    ],
    aiWorkflow: [
      {
        tool: 'DataGrip AI',
        usageType: 'Optional / Workflow Tool',
        role: 'SQL syntax verification and window-function partitioning review across MySQL CTE queries.'
      },
      {
        tool: 'Claude',
        usageType: 'Documentation & Code Review',
        role: 'Structured the two-phase cleaning vs. EDA breakdown and funding/headcount caveat framing.'
      }
    ],
    limitations: [
      'Layoff headcount fields (total_laid_off) and percentage_laid_off contain NULL values for events where companies disclosed one metric without the other, so percentage_laid_off = 1 rows reflect full closures only where reported.',
      'funds_raised_millions represents cumulative capital raised rather than current cash reserves or operating burn rate.'
    ],
    coverImage: null,
    screenshotGallery: [],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/MySQL/Layoffs_Project.sql',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Cleaning SQL (.sql)',
        url: '/resources/mysql/Layoffs_Project.sql',
        type: 'download',
        icon: 'bi-filetype-sql'
      },
      {
        label: 'Download Trend EDA SQL (.sql)',
        url: '/resources/mysql/Layoffs_EDA.sql',
        type: 'download',
        icon: 'bi-filetype-sql'
      },
      {
        label: 'View Cleaning Script on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/MySQL/Layoffs_Project.sql',
        type: 'external',
        icon: 'bi-github'
      },
      {
        label: 'View Trend EDA SQL on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/MySQL/Layoffs_EDA.sql',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'movie-industry-revenue',
    slug: 'movie-industry-revenue-analysis',
    title: 'Movie Industry Revenue & Financial Performance Analysis',
    domain: 'Financial & Entertainment Analytics',
    category: 'Python',
    filterTags: [
      'Featured Projects',
      'Python',
      'Statistics',
      'Financial Analytics'
    ],
    platformType: 'python',
    featured: true,
    order: 4,
    shortDescription:
      'Explored film production budgets, box-office gross revenue, audience scores, and IMDb vote counts in Python using Pandas, NumPy, Matplotlib, and Seaborn regression & correlation matrices.',
    detailedDescription:
      'A quantitative Python exploratory and correlation study built in Movie Portfolio Project.ipynb. Evaluates missingness across 18 attributes, inspects box-office revenue skewness via boxplots, models linear relationships between budget, audience votes, and gross revenue using Seaborn regplot, and compares Pearson, Kendall, and Spearman rank correlations across numeric variables.',
    businessObjective:
      'Determine which measurable film attributes—production budget, audience rating score, or viewer vote volume—correlate most strongly with box-office gross performance.',
    businessProblem:
      'Studios commit massive upfront production budgets with uncertain theatrical returns; analysts must rigorously test numeric drivers of gross revenue without misinterpreting arbitrary categorical codes or mistaking gross receipts for net profit.',
    projectObjectives: [
      'Audit column data types, missing-value percentages, duplicates, and box-office revenue outliers across historical film releases.',
      'Compare linear (Pearson) and rank-based (Spearman, Kendall) correlations across numeric features: budget, gross, votes, score, runtime, and year.',
      'Visualize budget-vs-gross and score-vs-gross relationships with fitted Seaborn regression plots.',
      'Flag methodological pitfalls of numeric label-encoding categorical fields (company, director, genre) prior to correlation checks.'
    ],
    datasetInfo: {
      source: 'Movie Portfolio Project.ipynb (movies.csv — external local dataset required for notebook execution)',
      attribution: 'Historical Film Industry Dataset (AlexTheAnalyst Movie Portfolio Project)',
      records: '6,820 film records preserved in executed notebook outputs (original movies.csv CSV not bundled locally)',
      columns: '18 columns: budget, company, country, director, genre, gross, name, rating, released, runtime, score, star, votes, writer, year, plus sparse summary fields',
      timePeriod: 'Multi-decade historical theatrical releases',
      importantVariables: ['budget', 'gross', 'votes', 'score', 'runtime', 'year', 'genre', 'company'],
      dataTypes: 'float64 (budget, gross, score), int64 (runtime, votes, year), categorical object strings'
    },
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Statistics'],
    analyticsMethodology: {
      dataCollection:
        'Loaded historical movie metadata in Jupyter Notebook with Pandas; documented movies.csv as an external dependency since raw CSV files are omitted from lightweight web hosting.',
      dataCleaning: [
        'Looped across all 18 columns to compute percentage missingness (0% missing across core numeric and categorical fields; 99%–100% sparse trailing summary columns identified).',
        'Verified data types via df.dtypes, inspected gross box-office outliers with df.boxplot(column=["gross"]), and ran df.drop_duplicates().'
      ],
      eda: [
        'Sorted films by gross box-office revenue to inspect top theatrical earners (Star Wars: Episode VII, Avatar, Titanic, Jurassic World, The Avengers).',
        'Examined gross revenue distribution across MPAA rating tiers using Seaborn swarmplot and stripplot visuals.'
      ],
      statisticalAnalysis: [
        'Computed Pearson, Kendall, and Spearman correlation matrices across strictly numeric features (budget, gross, runtime, score, votes, year).',
        'Plotted OLS regression trends via sns.regplot(x="gross", y="budget") and sns.regplot(x="score", y="gross").',
        'Methodological review: Avoided relying on arbitrary cat.codes / factorize() label-encoding Pearson correlations, which distort nominal categories (company, director, genre) into false ordinal orderings.'
      ]
    },
    dataPreparation: [
      'Audited null percentages across all 18 columns and evaluated gross revenue outliers.',
      'Restricted quantitative correlation interpretation strictly to continuous/ordinal numeric metrics (budget, gross, votes, score, runtime, year).'
    ],
    methodology: [
      'Audit: Null percentage loop, dtype inspection, outlier boxplot, and deduplication.',
      'Visual Regression: Fitted budget-vs-gross and audience-score-vs-gross Seaborn regression plots.',
      'Multi-Method Correlation: Cross-checked Pearson, Spearman, and Kendall coefficients to verify robustness against right-skewed box-office blockbusters.'
    ],
    codeSnippet: `# Numeric correlation comparison (excluding arbitrary categorical label encodings)
pearson_corr = df.corr(method="pearson", numeric_only=True)
spearman_corr = df.corr(method="spearman", numeric_only=True)
kendall_corr = df.corr(method="kendall", numeric_only=True)

sns.regplot(x="gross", y="budget", data=df)
sns.heatmap(pearson_corr, annot=True)`,
    findings: [
      'Production budget has the strongest positive correlation with box-office gross across every statistical method: Pearson r = 0.712, Spearman ρ = 0.699, and Kendall τ = 0.523.',
      'Audience engagement volume (IMDb votes) correlates strongly with gross revenue (Pearson r = 0.662, Spearman ρ = 0.668), whereas review rating score alone shows weak correlation with box-office gross (Pearson r = 0.166, Spearman ρ = 0.046).',
      'Applying Pearson correlation to arbitrary category/factorize numeric codes creates spurious inflation (e.g., artificially inflating budget–gross or name correlations); correlation testing on film metadata must remain restricted to genuine numeric variables or ANOVA/categorical group comparisons.'
    ],
    recommendations: [
      'Evaluate audience buzz and marketing reach (proxied by engagement volume) alongside production spend, since high review scores alone do not guarantee high box-office gross.',
      'Use ANOVA or non-parametric Kruskal-Wallis tests—rather than numeric label encoding—when testing whether categorical genres or studios explain revenue differences.'
    ],
    aiWorkflow: [
      {
        tool: 'GitHub Copilot & Julius AI',
        usageType: 'Optional / Workflow Tool',
        role: 'Assisted cross-checking Spearman vs. Pearson rank sensitivity and identifying categorical encoding caveats.'
      }
    ],
    limitations: [
      'External dataset dependency: movies.csv is referenced locally in Movie Portfolio Project.ipynb and must be supplied to re-run cells end to end.',
      'Box-office gross minus production budget cannot be labeled verified net profit because theatrical exhibitor splits, global P&A marketing expenses, and ancillary streaming/licensing revenue are absent from the dataset.'
    ],
    coverImage: '/images/projects/movie-budget-vs-gross.png',
    screenshotGallery: [
      {
        src: '/images/projects/movie-budget-vs-gross.png',
        caption: 'Seaborn regression plot comparing film production budget against box-office gross (Pearson r = 0.712)'
      },
      {
        src: '/images/projects/movie-numeric-correlation.png',
        caption: 'Annotated Pearson correlation heatmap across numeric film metrics (budget, gross, runtime, score, votes, year)'
      },
      {
        src: '/images/projects/movie-score-vs-gross.png',
        caption: 'Seaborn regression plot illustrating weak correlation between critic/audience score and gross revenue (r = 0.166)'
      },
      {
        src: '/images/projects/movie-gross-boxplot.png',
        caption: 'Boxplot highlighting blockbuster revenue skewness and upper-tail outliers in gross receipts'
      }
    ],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Movie_Portfolio_Project.ipynb',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Jupyter Notebook (.ipynb)',
        url: '/resources/python/movie_industry_analysis.ipynb',
        type: 'download',
        icon: 'bi-journal-code'
      },
      {
        label: 'View Notebook on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Movie_Portfolio_Project.ipynb',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'tableau-airbnb',
    slug: 'seattle-airbnb-tableau-dashboard',
    title: 'Airbnb Listings & Pricing Analysis',
    domain: 'Real Estate & Hospitality Analytics',
    category: 'Tableau',
    filterTags: ['Featured Projects', 'Tableau'],
    platformType: 'tableau',
    featured: true,
    order: 5,
    shortDescription:
      'Combined Seattle Airbnb Listings and Calendar tables in Tableau to analyze average nightly price by bedroom ($96.2–$584.8), distinct listing counts, zipcode price map, and 2016 weekly revenue.',
    detailedDescription:
      'A multi-sheet Tableau Desktop dashboard joining Seattle Airbnb Listings and Calendar tables on an inner join to evaluate bedroom-level nightly pricing, listing inventory concentration, zipcode spatial price distribution, and 2016 weekly calendar revenue growth.',
    businessObjective:
      'Analyze how Airbnb nightly listing prices, inventory supply, and weekly calendar revenue vary across Seattle zipcodes, bedroom counts, and calendar dates.',
    businessProblem:
      'Prospective hosts and market analysts need to combine static property attributes (zipcode, bedrooms, listing IDs) with time-series calendar pricing to identify high-yield neighborhoods and room sizes.',
    projectObjectives: [
      'Join static Seattle property listings with 2016 daily calendar pricing records inside Tableau.',
      'Benchmark average nightly price and listing supply across 1- to 6-bedroom accommodations.',
      'Visualize spatial price concentration across Seattle zipcodes and track seasonal weekly calendar revenue.'
    ],
    datasetInfo: {
      source: 'AirBnb.twbx (Listings+ Tableau Full Project: Listings$ inner-joined with Calendar$)',
      attribution: 'Seattle Airbnb Open Data packaged in Tableau Desktop workbook (AirBnb.twbx)',
      records: 'Packaged Tableau Hyper Extract (2,580+ listings across 1–6 bedrooms)',
      columns: 'id, zipcode, bedrooms, price, price (Calendar), date, latitude, longitude, neighbourhood_cleansed',
      timePeriod: '2016 Calendar Year (Week of Date)',
      importantVariables: ['zipcode', 'bedrooms', 'price', 'price (Calendar)', 'date', 'Latitude / Longitude (generated)'],
      dataTypes: 'Geographic zipcodes/coordinates, integer bedroom counts, currency pricing, weekly calendar dates'
    },
    tools: ['Tableau Desktop', 'Packaged Workbook (.twbx)', 'Multi-Table Inner Join', 'Geographic Mapping'],
    analyticsMethodology: {
      dataCollection: 'Extracted Seattle Listings$ and Calendar$ spreadsheets into Tableau Hyper storage.',
      dataCleaning: [
        'Joined Listings$ and Calendar$ tables via an inner join on listing identifiers.',
        'Filtered Bedrooms (keeping 6 of 8 bedroom categories: 1 through 6 bedrooms) and aggregated distinct listing IDs and average nightly price.'
      ],
      eda: [
        'Compared average nightly price vs. distinct inventory count by bedroom size.',
        'Evaluated geographic neighborhood price gradients via Seattle multipolygon zipcode mapping and ranked bar charts.',
        'Tracked 52-week 2016 cumulative calendar pricing seasonality.'
      ],
      statisticalAnalysis: null
    },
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
      'Publish the packaged workbook to Tableau Public to enable interactive zipcode and bedroom filtering directly in the browser.',
      'Evaluate nightly pricing competitiveness in 1-bedroom units (1,811 listings) where supply density is highest.'
    ],
    aiWorkflow: [
      {
        tool: 'Tableau Agent',
        usageType: 'Optional / Workflow Tool',
        role: 'Can support rapid calculated-field checks and seasonal calendar annotation when extending the workbook.'
      }
    ],
    limitations: [
      'Calendar prices represent host-listed asking rates rather than confirmed booked-occupancy transaction revenue.',
      'Interactive web filtering requires Tableau Desktop or uploading AirBnb.twbx to Tableau Public.'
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
    id: 'excel-bike-sales',
    slug: 'bike-sales-excel-analysis',
    title: 'Bike Buyers Sales & Customer Demographics Analysis',
    domain: 'Customer & Sales Analytics',
    category: 'Excel',
    filterTags: ['Featured Projects', 'Excel'],
    platformType: 'excel',
    featured: true,
    order: 6,
    shortDescription:
      'Deduplicated 1,026 customer records to 1,000 clean rows in Excel and built PivotTables, PivotCharts, and a Marital Status slicer analyzing income (₹), commute distance, and age bracket.',
    detailedDescription:
      'An end-to-end Microsoft Excel analytics workbook transforming a raw bike-buyer demographic export into an interactive PivotTable dashboard. After removing 26 duplicate records and standardizing categorical codes, customer purchasing behavior was segmented across gender, income (₹), age brackets, and commute distance with a Marital Status slicer.',
    businessObjective:
      'Identify which customer demographic segments, income tiers, and daily commute distances show the highest bike purchase conversion.',
    businessProblem:
      'Raw customer records contained duplicate entries, abbreviated status codes (M/S, F/M), and continuous ages without segmentation, preventing clear buyer profiling.',
    projectObjectives: [
      'Deduplicate raw customer demographic records cleanly without corrupting the source worksheet.',
      'Engineer readable categorical codes and age-bracket segments using Excel IF formulas.',
      'Combine PivotTables, PivotCharts, and a Marital Status slicer into an interactive stakeholder dashboard.'
    ],
    datasetInfo: {
      source: 'Bike_Sales_Project.xlsx (bike_buyers & Working sheet tabs)',
      attribution: 'Bike Buyers Customer Demographics Excel Workbook (savdas45/Data-Analysis)',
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
    analyticsMethodology: {
      dataCollection: 'Imported raw customer purchase table into the source bike_buyers sheet and cloned to a clean Working tab.',
      dataCleaning: [
        'Removed 26 duplicate rows from the raw 1,026-row bike_buyers sheet to produce a clean 1,000-customer Working sheet.',
        'Standardized Marital Status (M/S → Married/Single) and Gender (F/M → Female/Male) for readable PivotTable labels.',
        'Formatted Income values in Indian Rupees (₹) and engineered an Age-bracket column using a nested IF formula.'
      ],
      eda: [
        'Summarized buyer vs. non-buyer income averages by gender, conversion across five commute tiers, and purchases across three age cohorts.'
      ],
      statisticalAnalysis: null
    },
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
    aiWorkflow: [],
    limitations: [
      'Static Excel workbook snapshot without timestamped seasonality or regional store inventory counts.'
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

  // =========================================================
  // ADDITIONAL NEW PORTFOLIO PROJECTS (07–10)
  // =========================================================
  {
    id: 'us-housing-shiny-dashboard',
    slug: 'us-housing-market-intelligence',
    title: 'US Housing Market Intelligence Dashboard',
    domain: 'Real Estate Analytics',
    category: 'Python',
    filterTags: ['Python'],
    platformType: 'python',
    featured: false,
    order: 7,
    shortDescription:
      'Engineered and debugged a Python Shiny + Plotly real estate dashboard analyzing state-level median list prices, housing inventory, and monthly new listings across 3,723 regional observations.',
    detailedDescription:
      'An interactive Python Shiny & Plotly analytics application tracking U.S. housing market supply and pricing from April 2018 to April 2024 across all 50 states, DC, and the national benchmark. Audits and resolves a critical KPI bug in the starter app where the Home Inventory % Change card erroneously queried median_listing_price_df and misformatted negative percentages.',
    businessObjective:
      'Provide regional real estate analysts with synchronized state filtering, date-range slicing, interactive Plotly time series, and tabular data inspection for pricing and housing inventory.',
    businessProblem:
      'Raw metro housing CSVs store hundreds of wide date columns across metro areas; additionally, the initial app.py implementation mixed price data into the inventory KPI box and misformatted negative changes (producing "--" double signs).',
    projectObjectives: [
      'Transform wide metro-level housing CSVs (Metro_mlp, Metro_invt_fs, Metro_new_listings) into long state-aggregated time series via an ETL script (etl.py).',
      'Fix Home Inventory % Change to compute period-over-period change strictly from for_sale_filtered() with accurate sign formatting.',
      'Build reactive Shiny KPI value boxes, tabbed Plotly charts, and DataGrid tables filterable by state and date range.'
    ],
    datasetInfo: {
      source: 'app.py, app_starting_code.py, us-housing-app/alex/etl.py & state_choices.py',
      attribution: 'Zillow Metro Housing Research CSVs processed into list_price.csv, for_sale.csv, and listings.csv',
      records: '3,723 rows per reshaped state dataset (51 states/DC + United States × 73 monthly intervals)',
      columns: 'StateName, Date, Value (reshaped from 6 region metadata columns + wide monthly date columns)',
      timePeriod: 'April 30, 2018 – April 30, 2024',
      importantVariables: ['StateName', 'Date', 'Median List Price ($)', 'Home Inventory Count', 'New Listings Count'],
      dataTypes: 'Categorical state abbreviations (STATE_CHOICES), YYYY-MM-DD dates, numeric USD & unit counts'
    },
    tools: ['Python', 'Pandas', 'Shiny', 'Plotly'],
    analyticsMethodology: {
      dataCollection:
        'Reshaped three Zillow metro CSVs using etl.py: grouping by StateName with .mean() for median list prices and .sum() / country benchmarks via pd.melt().',
      dataCleaning: [
        'Audited and fixed the root app.py bug where change() referenced median_listing_price_df instead of for_sale_filtered().',
        'Fixed percentage sign formatting (sign = "+" if percent_change > 0 else "") so negative drops do not render "--" prefixes.',
        'Removed leftover "index" melt artifacts and standardized date filtering via pd.to_datetime(..., format="%Y-%m-%d").dt.date.'
      ],
      eda: [
        'Compared national list-price appreciation (April 2018–April 2024) against latest state price leaders and month-over-month inventory growth.',
        'Verified raw Metro_*.csv dependencies and pre-aggregated CSV outputs inside us-housing-app/alex.'
      ],
      statisticalAnalysis: null
    },
    dataPreparation: [
      'Audited both root app.py / app_starting_code.py and refactored reactive calculation version in us-housing-app/alex/app.py.',
      'Resolved KPI data-source mismatch on the Home Inventory % Change card and validated date slicing.'
    ],
    methodology: [
      'ETL Layer (etl.py): Melt wide monthly Zillow columns into normalized (StateName, Date, Value) CSVs.',
      'Reactive Layer (Shiny @reactive.calc): Cache CSV reads upstream and filter by date_range and STATE_CHOICES downstream.',
      'Presentation Layer: KPI Value Boxes paired with tabbed Plotly line plots and render.DataGrid tables.'
    ],
    codeSnippet: `@render.ui
def change():
    # Fixed: reads for_sale_filtered() rather than median_listing_price_df
    df = for_sale_filtered()
    df = df[df["StateName"] == input.state()].sort_values("Date")
    last_value = df.iloc[-1, -1]
    second_last_value = df.iloc[-2, -1]
    percent_change = (last_value - second_last_value) / second_last_value * 100
    sign = "+" if percent_change > 0 else ""
    return f"{sign}{percent_change:.2f}%"`,
    tablePreview: {
      caption: 'Verified U.S. Housing Metrics Computed from Processed Housing CSVs',
      headers: ['Metric / State', 'Period', 'Verified Value'],
      rows: [
        ['United States Avg List Price', '2018-04-30 -> 2024-04-30', '$271,267 -> $392,967'],
        ['United States Home Inventory', '2024-03-31 -> 2024-04-30', '913,834 -> 966,853 (+5.80% MoM)'],
        ['Hawaii (HI) Highest State Mean', '2024-04-30', '$1,041,584'],
        ['Massachusetts (MA) Rank #2', '2024-04-30', '$808,586'],
        ['Colorado (CO) Rank #3', '2024-04-30', '$734,965']
      ]
    },
    findings: [
      'Across processed U.S. housing records (3,723 state-month observations from 2018-04-30 to 2024-04-30), the U.S. benchmark mean list price grew from $271,267 in April 2018 to $392,967 in April 2024.',
      'National active for-sale inventory increased +5.80% month-over-month from 913,834 units (March 2024) to 966,853 units (April 2024), while Hawaii ($1,041,584), Massachusetts ($808,586), Colorado ($734,965), and California ($676,464) led latest state price averages.',
      'Code audit uncovered a critical logic error in root app.py where the Home Inventory % Change card computed changes from median_listing_price_df and printed double minus signs on declines; switching to the refactored reactive for_sale_filtered() pipeline resolves both issues.'
    ],
    recommendations: [
      'Add explicit chronological sorting (.sort_values("Date")) and null-dropping before slicing iloc[-1] / iloc[-2] so states with sparse trailing months never yield NaN KPI percentages.',
      'Bundle etl.py outputs (list_price.csv, for_sale.csv, listings.csv) and state_choices.py cleanly alongside app.py when deploying to Posit Connect or Hugging Face Spaces.'
    ],
    aiWorkflow: [
      {
        tool: 'GitHub Copilot & Claude',
        usageType: 'Documentation & Code Review',
        role: 'Assisted auditing reactive dependency graphs in Shiny and verifying the inventory dataframe mismatch and sign-formatting edge case.'
      }
    ],
    limitations: [
      'Requires a Python Shiny runtime (shiny, shinywidgets, plotly, faicons, pandas) plus state_choices.py and the pre-aggregated CSVs in the execution directory.',
      'State-level figures computed via mean/sum of metro series differ slightly from population-weighted Zillow headline indexes.'
    ],
    coverImage: null,
    screenshotGallery: [],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/tree/main/Python-Pandas/us-housing-app',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Fixed Shiny App (.py)',
        url: '/resources/python/us_housing_app.py',
        type: 'download',
        icon: 'bi-filetype-py'
      },
      {
        label: 'View Shiny App on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/tree/main/Python-Pandas/us-housing-app',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'ecommerce-price-monitoring',
    slug: 'ecommerce-price-monitoring-pipeline',
    title: 'E-commerce Price Monitoring & Competitive Intelligence',
    domain: 'E-commerce Analytics',
    category: 'Automation',
    filterTags: ['Python', 'SQL', 'Automation'],
    platformType: 'python',
    featured: false,
    order: 8,
    shortDescription:
      'Automated Python product price extraction and timestamped historical tracking pipeline using Requests, BeautifulSoup, Pandas, and scheduled CSV appending with credential sanitization.',
    detailedDescription:
      'An E-commerce Analytics automation notebook (Amazon Web Scraper Project.ipynb) demonstrating recurring product monitoring, HTML attribute parsing, whitespace & currency symbol normalization, UTC/date timestamping, and threshold alert logic designed to feed historical SQL price tables.',
    businessObjective:
      'Track product pricing history automatically over time so retail analysts and shoppers can detect price drops, compare promotional timing, and store clean longitudinal snapshots.',
    businessProblem:
      'Manual spot checks miss brief promotional discounts on product listings, while raw scraped HTML strings include currency symbols, excess whitespace, and missing capture timestamps.',
    projectObjectives: [
      'Retrieve permitted product page attributes reliably using HTTP User-Agent headers and BeautifulSoup DOM parsing.',
      'Strip whitespace and currency prefixes to coerce price values into clean numeric fields paired with collection dates.',
      'Encapsulate extraction and append logic into an automated check_price() routine for scheduled runs and threshold alerting.'
    ],
    datasetInfo: {
      source: 'Amazon Web Scraper Project.ipynb (AmazonWebScraperDataset.csv schema)',
      attribution: 'Authorized / educational e-commerce HTML parsing & price logging project',
      records: 'Timestamped longitudinal append log (Title, Price, Date)',
      columns: '3 core columns: Title, Price, Date',
      timePeriod: 'Daily scheduled interval tracking (86,400-second cadence)',
      importantVariables: ['Title', 'Price', 'Date'],
      dataTypes: 'Product Title string, decimal Price USD (16.99), ISO Date (YYYY-MM-DD)'
    },
    tools: ['Python', 'BeautifulSoup', 'Requests', 'Pandas', 'SQL', 'Automation'],
    analyticsMethodology: {
      dataCollection:
        'Configured HTTP GET requests with browser headers, parsed HTML via BeautifulSoup.prettify(), and extracted #productTitle and pricing nodes.',
      dataCleaning: [
        'Stripped leading/trailing whitespace and "$" currency symbol (price.strip()[1:]) into clean decimal string format.',
        'Removed example SMTP credential placeholders and replaced local Windows file paths for publishable portfolio safety.'
      ],
      eda: [
        'Appended daily snapshots cleanly into CSV storage and verified schema structure via Pandas DataFrame inspection.'
      ],
      statisticalAnalysis: null
    },
    dataPreparation: [
      'Normalized scraped title and price text by stripping surrounding newlines and currency prefixes.',
      'Enforced consistent Title, Price, Date column ordering for automated append writes.'
    ],
    methodology: [
      'Single-Pass Parser: Extract title and price nodes cleanly via BeautifulSoup.',
      'Modular Automation: Combine extraction, cleaning, date stamping, and CSV append into check_price().',
      'Sanitized Alert Hook: Guarded SMTP notification skeleton reading credentials strictly from environment variables.'
    ],
    codeSnippet: `def check_price(url, headers, output_csv="price_history.csv"):
    page = requests.get(url, headers=headers, timeout=20)
    soup = BeautifulSoup(page.content, "html.parser")
    title = soup.find(id="productTitle").get_text(strip=True)
    price_raw = soup.find(id="priceblock_ourprice").get_text(strip=True)
    price = float(price_raw.lstrip("$").replace(",", ""))
    today = datetime.date.today().isoformat()

    row = pd.DataFrame([{"Title": title, "Price": price, "Date": today}])
    write_header = not os.path.exists(output_csv)
    row.to_csv(output_csv, mode="a", header=write_header, index=False)`,
    tablePreview: {
      caption: 'Verified Notebook Output Sample & Cleaned Historical Log Schema',
      headers: ['Title', 'Price', 'Date'],
      rows: [
        ['Funny Got Data MIS Data Systems Business Analyst T-Shirt', '16.99', '2021-08-21']
      ]
    },
    findings: [
      'Encapsulating BeautifulSoup extraction, string stripping, and date stamping inside check_price() converts unstructured product HTML into clean longitudinal rows (e.g., product title normalized and price cleaned from "$16.99" to numeric "16.99" on 2021-08-21).',
      'Using append mode (mode="a", header=False after initial creation) preserves historical price movements without overwriting earlier intervals.',
      'Productionizing the script requires externalizing SMTP credentials and switching from fixed CSS IDs (#priceblock_ourprice) to official product APIs or multi-selector fallbacks.'
    ],
    recommendations: [
      'Migrate from direct HTML scraping to authorized vendor APIs (such as Amazon Product Advertising API or merchant feeds) for compliant multi-SKU tracking at scale.',
      'Persist historical price snapshots into an indexed SQL table keyed by (product_id, captured_at) to calculate 7-day rolling minimums and automated discount percentages.'
    ],
    aiWorkflow: [
      {
        tool: 'n8n & GitHub Copilot',
        usageType: 'Optional / Workflow Tool',
        role: 'Schedule orchestration concepts and defensive error-handling/credential sanitization refactoring.'
      }
    ],
    limitations: [
      'Live e-commerce DOM structures evolve frequently and enforce rate-limiting/anti-bot policies; production monitoring should always use permitted APIs or authorized data feeds.',
      'Credential placeholders in the original notebook were sanitized to protect security.'
    ],
    coverImage: null,
    screenshotGallery: [],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Amazon_Web_Scraper_Project.ipynb',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Sanitized Notebook (.ipynb)',
        url: '/resources/python/amazon_price_tracker_sanitized.ipynb',
        type: 'download',
        icon: 'bi-journal-code'
      },
      {
        label: 'View Notebook on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/Python-Pandas/Amazon_Web_Scraper_Project.ipynb',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'nashville-housing-sql-cleaning',
    slug: 'nashville-property-data-quality',
    title: 'Nashville Property Sales & Data Quality Analysis',
    domain: 'Real Estate Analytics',
    category: 'SQL',
    filterTags: ['SQL', 'Power BI'],
    platformType: 'mysql',
    featured: false,
    order: 9,
    shortDescription:
      'Executed relational SQL data quality engineering across 56,477 Nashville property sale records—standardizing dates, self-joining missing addresses, splitting composite addresses, normalizing flags, and isolating duplicates.',
    detailedDescription:
      'A relational data engineering and property analytics SQL project (Data Cleaning Portfolio Project Queries.sql) built on 56,477 Nashville Housing transactions across 19 columns. Implements non-destructive column transformations, ParcelID self-join address imputation, multi-part string parsing, SoldAsVacant standardization, and CTE ROW_NUMBER() duplicate auditing alongside MySQL-compatible query translations.',
    businessObjective:
      'Eliminate missing property addresses, duplicate deed records, and inconsistent boolean flags in a 56,477-row housing dataset so location pricing and sales trends report accurately.',
    businessProblem:
      'Raw Nashville property records combined street/city/state values inside single strings, contained missing PropertyAddress cells despite shared ParcelIDs, mixed Y/N and Yes/No SoldAsVacant flags, and stored SQL Server-specific functions requiring MySQL portability.',
    projectObjectives: [
      'Standardize transaction dates and split PropertyAddress and OwnerAddress into clean street, city, and state columns.',
      'Populate NULL PropertyAddress entries via relational self-joins matching ParcelID with distinct UniqueID.',
      'Normalize SoldAsVacant labels cleanly and verify duplicate keys via ROW_NUMBER() window functions before deletion.',
      'Provide MySQL-compatible equivalents (COALESCE, SUBSTRING_INDEX, STR_TO_DATE) for cross-engine execution.'
    ],
    datasetInfo: {
      source: 'Data Cleaning Portfolio Project Queries.sql & Nashville Housing Data for Data Cleaning.xlsx',
      attribution: 'Nashville Housing Property Sales Dataset (56,477 records)',
      records: '56,477 property sales rows',
      columns: '19 columns: UniqueID, ParcelID, LandUse, PropertyAddress, SaleDate, SalePrice, LegalReference, SoldAsVacant, OwnerName, OwnerAddress, Acreage, TaxDistrict, LandValue, BuildingValue, TotalValue, YearBuilt, Bedrooms, FullBath, HalfBath',
      timePeriod: 'Multi-year Nashville property deed transactions',
      importantVariables: ['UniqueID', 'ParcelID', 'PropertyAddress', 'OwnerAddress', 'SaleDate', 'SalePrice', 'LegalReference', 'SoldAsVacant'],
      dataTypes: 'Unique ID & integer room/value fields, datetime/date SaleDate, currency SalePrice, composite address strings'
    },
    tools: ['SQL', 'MySQL', 'Data Cleaning', 'Window Functions (ROW_NUMBER)', 'Self-Joins', 'Power BI'],
    analyticsMethodology: {
      dataCollection:
        'Audited Nashville Housing Data for Data Cleaning.xlsx (56,477 rows × 19 columns) and mapped every transformation in Data Cleaning Portfolio Project Queries.sql.',
      dataCleaning: [
        'Date Standardization: Added SaleDateConverted (DATE) via CONVERT/STR_TO_DATE to prevent timestamp ambiguity.',
        'Self-Join Imputation: Joined table a with b on a.ParcelID = b.ParcelID AND a.UniqueID <> b.UniqueID using ISNULL/COALESCE to backfill missing PropertyAddress values.',
        'Address Parsing: Split PropertyAddress (street, city) via SUBSTRING/CHARINDEX (MySQL: SUBSTRING_INDEX) and parsed 3-part OwnerAddress into OwnerSplitAddress, OwnerSplitCity, and OwnerSplitState.',
        'Categorical & Duplicate Hygiene: Mapped SoldAsVacant ("Y" -> "Yes", "N" -> "No") via CASE and audited duplicates partitioned by (ParcelID, PropertyAddress, SalePrice, SaleDate, LegalReference).'
      ],
      eda: [
        'Grouped SoldAsVacant counts to expose inconsistent Y/N vs. Yes/No entries prior to CASE standardization.',
        'Audited duplicate rows via RowNumCTE (where row_num > 1) before dropping redundant source address columns.'
      ],
      statisticalAnalysis: null
    },
    dataPreparation: [
      'Preserved raw workbook spreadsheets untouched and inspected duplicate counts cleanly with SELECT before executing any DELETE.',
      'Documented MySQL-compatible equivalents alongside the source T-SQL script (e.g., PARSENAME -> SUBSTRING_INDEX, ISNULL -> COALESCE).'
    ],
    methodology: [
      'Step 1: Schema conversion on SaleDate and self-join address recovery via ParcelID.',
      'Step 2: Delimiter parsing on PropertyAddress and OwnerAddress into atomic location attributes.',
      'Step 3: CASE standardization and ROW_NUMBER() window-function duplicate verification.'
    ],
    sqlScript: `-- Cleaned SQL Pipeline (T-SQL Source + MySQL Equivalents Documented)
-- 1. Populate missing PropertyAddress via ParcelID self-join
-- MySQL equivalent: UPDATE nashville_housing a JOIN nashville_housing b
--   ON a.ParcelID = b.ParcelID AND a.UniqueID <> b.UniqueID
--   SET a.PropertyAddress = COALESCE(a.PropertyAddress, b.PropertyAddress)
--   WHERE a.PropertyAddress IS NULL;

Select a.ParcelID, a.PropertyAddress, b.ParcelID, b.PropertyAddress,
       ISNULL(a.PropertyAddress, b.PropertyAddress)
From PortfolioProject.dbo.NashvilleHousing a
JOIN PortfolioProject.dbo.NashvilleHousing b
  on a.ParcelID = b.ParcelID
  AND a.[UniqueID ] <> b.[UniqueID ]
Where a.PropertyAddress is null;

-- 2. Standardize SoldAsVacant ("Y"/"N" -> "Yes"/"No")
Update NashvilleHousing
SET SoldAsVacant = CASE
  When SoldAsVacant = 'Y' THEN 'Yes'
  When SoldAsVacant = 'N' THEN 'No'
  ELSE SoldAsVacant
END;

-- 3. Audit duplicate records using ROW_NUMBER() before deletion
WITH RowNumCTE AS (
  Select *,
    ROW_NUMBER() OVER (
      PARTITION BY ParcelID, PropertyAddress, SalePrice, SaleDate, LegalReference
      ORDER BY UniqueID
    ) row_num
  From PortfolioProject.dbo.NashvilleHousing
)
Select * From RowNumCTE Where row_num > 1 Order by PropertyAddress;`,
    tablePreview: {
      caption: 'Schema Audit & SQL Portability Translation Summary (56,477 Rows × 19 Columns)',
      headers: ['Cleaning Step', 'Source SQL Server Syntax', 'MySQL-Compatible Equivalent'],
      rows: [
        ['Date Normalization', 'CONVERT(Date, SaleDate)', 'STR_TO_DATE / CAST(SaleDate AS DATE)'],
        ['Missing Address Fill', 'ISNULL(a.PropertyAddress, b.PropertyAddress)', 'COALESCE(a.PropertyAddress, b.PropertyAddress)'],
        ['3-Part Owner Address', 'PARSENAME(REPLACE(OwnerAddress, ",", "."), 3..1)', 'SUBSTRING_INDEX(SUBSTRING_INDEX(OwnerAddress, ",", n), ",", -1)'],
        ['Duplicate Inspection', 'WITH RowNumCTE AS (... ROW_NUMBER() ...)', 'SELECT * FROM cte WHERE row_num > 1 (or staging delete)']
      ]
    },
    findings: [
      'Relational self-joining on shared ParcelID with unequal UniqueID recovers missing PropertyAddress records cleanly without external geocoding lookups across 56,477 housing records.',
      'Consolidating Y/N values into Yes/No via CASE and splitting composite OwnerAddress strings into atomic Address, City, and State columns unlocks clean location-wise aggregation in downstream Power BI reports.',
      'Translating T-SQL specific functions (ISNULL, CHARINDEX, PARSENAME) to standard SQL/MySQL (COALESCE, LOCATE, SUBSTRING_INDEX) ensures portability across database engines.'
    ],
    recommendations: [
      'Execute duplicate checks in read-only SELECT mode or staging tables first so original historical deeds in the raw Excel workbook remain intact.',
      'Connect the cleaned atomic location columns (PropertySplitCity, OwnerSplitState, SaleDateConverted, SalePrice) to Power BI for median price per city and bedroom comparisons.'
    ],
    aiWorkflow: [
      {
        tool: 'DataGrip AI & OpenRefine',
        usageType: 'Optional / Workflow Tool',
        role: 'Assisted mapping SQL Server PARSENAME/CHARINDEX expressions to clean MySQL SUBSTRING_INDEX syntax and validating duplicate partitions.'
      }
    ],
    limitations: [
      'Provided source script uses SQL Server (T-SQL) syntax and local SSMS bulk-import comments; execution in MySQL requires applying the documented syntax translations.',
      'Source Excel files (~6 MB each) are kept locally outside the lightweight static web bundle.'
    ],
    coverImage: null,
    screenshotGallery: [],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/MySQL/Nashville_Data_Cleaning.sql',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Cleaning SQL (.sql)',
        url: '/resources/mysql/Nashville_Data_Cleaning.sql',
        type: 'download',
        icon: 'bi-filetype-sql'
      },
      {
        label: 'View SQL Script on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/MySQL/Nashville_Data_Cleaning.sql',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },
  {
    id: 'covid19-sql-tableau',
    slug: 'global-covid19-data-exploration',
    title: 'Global COVID-19 Data Exploration & Visualization',
    domain: 'Healthcare Analytics',
    category: 'SQL',
    filterTags: ['SQL', 'Tableau', 'Excel'],
    platformType: 'mysql',
    featured: false,
    order: 10,
    shortDescription:
      'Explored 85,171 global COVID-19 pandemic & vaccination rows in SQL using JOINs, CTEs, rolling window sums, temp tables, and views paired with four curated Tableau visualization query tables.',
    detailedDescription:
      'A Healthcare Analytics SQL exploration and BI preparation project (COVID Portfolio Project - Data Exploration.sql & Tableau Portfolio Project SQL Queries.sql) spanning CovidDeaths.xlsx and CovidVaccinations.xlsx (85,171 records each). Implements population-adjusted infection rates, continent death counts, rolling vaccination dose summations via PARTITION BY window functions, reusable SQL Views, and clear epidemiological metric caveats.',
    businessObjective:
      'Evaluate global and country-level COVID-19 case burden, reported case-fatality ratios, continent rankings, and cumulative vaccination dose rollouts across populations.',
    businessProblem:
      'Raw pandemic workbooks mix country rows with continental/world summary aggregates (where continent IS NULL) and split epidemiological case records from vaccination administration tables across 59 and 37 columns.',
    projectObjectives: [
      'Separate valid country rows (WHERE continent IS NOT NULL) from continental/world totals so global aggregates avoid double-counting.',
      'Join CovidDeaths and CovidVaccinations on (location, date) and track rolling vaccination dose totals via OVER (PARTITION BY Location ORDER BY Location, Date).',
      'Materialize calculations cleanly using CTEs (PopvsVac), Temp Tables (#PercentPopulationVaccinated), and a SQL View, plus export four Tableau query tables.'
    ],
    datasetInfo: {
      source: 'COVID Portfolio Project - Data Exploration.sql, Tableau Portfolio Project SQL Queries.sql, CovidDeaths.xlsx & CovidVaccinations.xlsx',
      attribution: 'Our World in Data global COVID-19 cases, deaths, and vaccination tables (85,171 records)',
      records: '85,171 daily country/region observations in both CovidDeaths.xlsx and CovidVaccinations.xlsx',
      columns: '59 columns in CovidDeaths.xlsx; 37 columns in CovidVaccinations.xlsx',
      timePeriod: 'Multi-year pandemic tracking timeline (2020–2021 snapshot)',
      importantVariables: ['continent', 'location', 'date', 'population', 'total_cases', 'new_cases', 'total_deaths', 'new_deaths', 'new_vaccinations'],
      dataTypes: 'ISO/region strings, datetime dates, population & integer/float case/death/dose counters'
    },
    tools: ['SQL', 'MySQL', 'Tableau', 'Excel', 'CTEs & Window Functions', 'SQL Views'],
    analyticsMethodology: {
      dataCollection:
        'Audited CovidDeaths.xlsx (85,171 × 59) and CovidVaccinations.xlsx (85,171 × 37) and reviewed all exploration and Tableau export SQL queries.',
      dataCleaning: [
        'Filtered continent IS NOT NULL for country-level analyses and isolated continent IS NULL (excluding World, European Union, International) for clean continental death aggregates.',
        'Explicitly cast string-typed total_deaths and new_vaccinations counters to integer/numeric types prior to division and summation.'
      ],
      eda: [
        'Computed global totals (SUM(new_cases), SUM(new_deaths), DeathPercentage), peak country infection shares (MAX(total_cases)/population * 100), and continent death totals.',
        'Prepared 4 dedicated Tableau export queries covering global totals, continent death ranking, country peak infection %, and time-series infection percentages.'
      ],
      statisticalAnalysis: [
        'Metric validation audit: Distinguished reported Case Fatality Ratio (total_deaths / total_cases) from individual infection mortality risk, and cumulative vaccine doses (SUM(new_vaccinations)) from unique vaccinated individuals.'
      ]
    },
    dataPreparation: [
      'Excluded aggregate rows (' + "'World', 'European Union', 'International'" + ') when summarizing continental death totals to prevent double-counting.',
      'Structured rolling dose progression using CTE PopvsVac, temporary table #PercentPopulationVaccinated, and persistent SQL View PercentPopulationVaccinated.'
    ],
    methodology: [
      'Exploration Queries: Global metrics, country peak infection %, and continent rankings.',
      'Relational Join + Window Functions: Rolling dose sum partitioned by country and ordered chronologically.',
      'Tableau Integration Layer: Exported four curated query views for interactive map, bar, KPI, and forecast sheets.'
    ],
    sqlScript: `-- Rolling Vaccinations & View Creation (COVID Portfolio Project - Data Exploration.sql)
With PopvsVac (Continent, Location, Date, Population, New_Vaccinations, RollingVaccinations) as (
  Select dea.continent, dea.location, dea.date, dea.population, vac.new_vaccinations,
         SUM(CONVERT(int, vac.new_vaccinations)) OVER (
           Partition by dea.Location Order by dea.location, dea.Date
         ) as RollingVaccinations
  From PortfolioProject..CovidDeaths dea
  Join PortfolioProject..CovidVaccinations vac
    On dea.location = vac.location and dea.date = vac.date
  where dea.continent is not null
)
Select *, (RollingVaccinations / Population) * 100 as RollingDosesPer100
From PopvsVac;

-- Tableau Export Query #2: Clean Continent Death Totals (No Double-Counting)
Select location, SUM(cast(new_deaths as int)) as TotalDeathCount
From PortfolioProject..CovidDeaths
Where continent is null
  and location not in ('World', 'European Union', 'International')
Group by location
order by TotalDeathCount desc;`,
    tablePreview: {
      caption: 'Four Curated Tableau SQL Query Outputs (Tableau Portfolio Project SQL Queries.sql)',
      headers: ['Query #', 'Tableau Visual Purpose', 'Core Aggregation Logic'],
      rows: [
        ['Query 1', 'Global KPI Summary', 'SUM(new_cases), SUM(new_deaths), Reported CFR %'],
        ['Query 2', 'Continent Bar Chart', 'SUM(new_deaths) filtering out World, EU, International'],
        ['Query 3', 'Country Choropleth Map', 'MAX(total_cases) & MAX(total_cases/population)*100'],
        ['Query 4', 'Country Infection Time-Series', 'Daily population-normalized infection % for forecasting']
      ]
    },
    findings: [
      'Filtering WHERE continent IS NOT NULL for country queries—and excluding World, European Union, and International when querying continent IS NULL summaries—prevents severe regional double-counting across 85,171 pandemic records.',
      'Joining CovidDeaths and CovidVaccinations on (location, date) with SUM(...) OVER (PARTITION BY dea.Location ORDER BY dea.location, dea.Date) enables clean longitudinal tracking alongside a reusable PercentPopulationVaccinated SQL View.',
      'Strict metric definitions are essential in healthcare reporting: SUM(new_vaccinations)/population tracks cumulative doses administered per 100 residents (including two-dose regimens and boosters) rather than unique vaccinated individuals, and total_deaths/total_cases reflects reported case-fatality ratio.'
    ],
    recommendations: [
      'When adapting these SQL Server scripts into MySQL, convert CONVERT(int, ...) to CAST(... AS UNSIGNED) and materialize #Temp tables via CREATE TEMPORARY TABLE.',
      'Add explicit metric footnotes on Tableau dashboards clarifying cumulative vaccine doses vs. people_vaccinated and testing-rate dependency on CFR.'
    ],
    aiWorkflow: [
      {
        tool: 'NotebookLM & Claude',
        usageType: 'Documentation & Code Review',
        role: 'Epidemiological metric definition checks (CFR vs. IFR and vaccine doses vs. unique individuals) and MySQL portability review.'
      }
    ],
    limitations: [
      'Reported case counts depend on country-level testing capacity and reporting cadence across the 2020–2021 data extract.',
      'Large source workbooks (CovidDeaths.xlsx 17.4 MB and CovidVaccinations.xlsx 9.1 MB) remain stored locally rather than bundled inside static frontend assets.'
    ],
    coverImage: null,
    screenshotGallery: [],
    githubUrl: 'https://github.com/savdas45/Data-Analysis/blob/main/MySQL/COVID_Data_Exploration.sql',
    dashboardUrl: null,
    embedUrl: null,
    resources: [
      {
        label: 'Download Exploration SQL (.sql)',
        url: '/resources/mysql/COVID_Data_Exploration.sql',
        type: 'download',
        icon: 'bi-filetype-sql'
      },
      {
        label: 'Download Tableau Queries (.sql)',
        url: '/resources/mysql/COVID_Tableau_Queries.sql',
        type: 'download',
        icon: 'bi-filetype-sql'
      },
      {
        label: 'View Exploration SQL on GitHub',
        url: 'https://github.com/savdas45/Data-Analysis/blob/main/MySQL/COVID_Data_Exploration.sql',
        type: 'external',
        icon: 'bi-github'
      }
    ]
  },

  // =========================================================
  // PRESERVED EXISTING PORTFOLIO PROJECTS (11–17)
  // =========================================================
  {
    id: 'powerbi-survey',
    slug: 'data-professional-survey-power-bi',
    title: 'Data Professional Survey Breakdown Dashboard',
    domain: 'Workforce & Compensation Analytics',
    category: 'Power BI',
    filterTags: ['Power BI', 'Excel'],
    platformType: 'powerbi',
    featured: false,
    order: 11,
    shortDescription:
      'Modeled 630 global data professional survey responses in Power BI Desktop featuring a Countrywise Treemap, Salary by Profession bar chart, Language stacked column, Gender salary donut, and satisfaction gauges.',
    detailedDescription:
      'A Power BI Desktop business intelligence report built from the 630-respondent Data Professional Survey dataset. The report splits composite "Other (Please Specify):" answers, models average salary values across roles and geographies, and combines KPI cards, a treemap, bar/column charts, a gender donut, and two 0–10 satisfaction gauges.',
    businessObjective:
      'Benchmark compensation, programming language preferences, and workplace satisfaction across data job titles and geographies.',
    businessProblem:
      'Raw survey responses stored salary ranges as text brackets and combined free-text role/language entries with prefixes, requiring cleaning and aggregation before career trends could be compared.',
    projectObjectives: [
      'Parse composite "Other (Please Specify):" answers cleanly for job roles, countries, and favorite programming languages.',
      'Convert text compensation brackets into comparable average salary metrics by role and gender.',
      'Present workforce demographics and 0–10 satisfaction benchmarks in a single interactive Power BI report.'
    ],
    datasetInfo: {
      source: 'Survey_Proejct.pbix & Survey Proejct.xlsx (Data Professional Survey)',
      attribution: 'Data Professional Survey Breakdown Power BI Workbook (savdas45/Data-Analysis)',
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
    analyticsMethodology: {
      dataCollection: 'Imported 630 survey responses from Survey Proejct.xlsx into Power BI Desktop.',
      dataCleaning: [
        'Split composite free-text responses (Q1 Role, Q5 Programming Language, Q11 Country) on delimiter ":" to group custom "Other" entries cleanly.',
        'Derived Average Salary numeric values from survey salary bands to power role, country, and gender comparisons.',
        'Validated respondent counts (630 unique surveys) and average age (29.87 years).'
      ],
      eda: [
        'Combined KPI cards (630 Total Surveys, 29.87 Avg. Age), two 0–10 Gauge visuals (Happy With Salary: 4.27, Happiness IN Work/Life Balance: 5.74), Countrywise Breakdown Treemap, AVG. Salary By Profession bar chart, Favorite Programming language stacked column chart, and Average Salary By Gender donut chart.'
      ],
      statisticalAnalysis: null
    },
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
    aiWorkflow: [],
    limitations: [
      'Self-reported survey salary brackets converted to midpoints reflect sample sentiment rather than audited national payroll benchmarks.'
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
    id: 'databricks-us-emission',
    slug: 'us-emission-databricks-dashboard',
    title: 'United States Emission Breakdown Dashboard (Databricks AI/BI)',
    domain: 'Environmental & Geospatial Analytics',
    category: 'Databricks',
    filterTags: ['Databricks', 'SQL'],
    platformType: 'databricks',
    featured: false,
    order: 12,
    shortDescription:
      'Built a multi-visual Databricks AI/BI environmental analytics dashboard comparing U.S. county-level CO2e emissions, top-10 state percentage shares, and per-capita emissions versus population.',
    detailedDescription:
      'A Databricks AI/BI geospatial and quantitative dashboard analyzing United States emissions across states and counties. Combines a U.S. county map, a population vs. per-person emissions scatter plot, a top-10 state share donut chart, and a top-10 county bar ranking in million metric tons of CO2e.',
    businessObjective:
      'Identify the highest-emitting U.S. states and counties and evaluate how total emissions compare against population size and per-capita intensity.',
    businessProblem:
      'Raw county emissions datasets span thousands of localities; stakeholders need clear spatial, per-capita, and absolute rankings to prioritize high-impact regions.',
    projectObjectives: [
      'Map county-level U.S. CO2e emissions spatially inside Databricks AI/BI.',
      'Compare population scale vs. per-capita emission intensity to isolate outlier counties.',
      'Rank top-10 states by percentage share and top-10 counties by total million metric tons of CO2e.'
    ],
    datasetInfo: {
      source: 'Databricks/US-Emission_Project.pdf (Emission Dashboard)',
      attribution: 'U.S. County & State Emissions Dataset (savdas45/Data-Analysis Databricks project)',
      records: 'U.S. county- and state-level emissions breakdown',
      columns: 'state_abbr, county_state_name, population, emission per person, Total Emission (mton Co2e)',
      timePeriod: 'Cross-sectional U.S. emissions snapshot',
      importantVariables: ['state_abbr', 'county_state_name', 'population', 'emission per person', 'Total Emission'],
      dataTypes: 'Geographic coordinates/regions, numeric population, float per-capita emissions, numeric mton CO2e'
    },
    tools: ['Databricks', 'Databricks AI/BI Dashboards', 'SQL Analytics', 'Geospatial Map Visualization'],
    analyticsMethodology: {
      dataCollection: 'Loaded U.S. emissions records into Databricks workspace SQL tables.',
      dataCleaning: [
        'Aggregated county-level emissions into state percentages and ranked top 10 states and top 10 counties by mton CO2e.',
        'Computed per-person emission vs. population pairs to separate high-population hubs from high per-capita outliers.'
      ],
      eda: [
        'Rendered U.S. geospatial choropleth/point map alongside Emissions VS Population scatter plot, Top-10 state donut, and Top-10 county horizontal bar ranking.'
      ],
      statisticalAnalysis: null
    },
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
    aiWorkflow: [],
    limitations: [
      'Cross-sectional snapshot without multi-year sector breakdown (industrial vs. residential vs. transport).'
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
    id: 'databricks-sales',
    slug: 'sales-transaction-databricks-dashboard',
    title: 'Sales Transaction Analytics Dashboard (Databricks AI/BI)',
    domain: 'Retail & Sales Analytics',
    category: 'Databricks',
    filterTags: ['Databricks', 'SQL'],
    platformType: 'databricks',
    featured: false,
    order: 13,
    shortDescription:
      'Designed a Databricks AI/BI Sales Transaction Dashboard tracking product total price rankings, payment method share (Mastercard 34.32%, Amex 33.18%, Visa 32.49%), and daily quantity trends.',
    detailedDescription:
      'A Databricks AI/BI Lakehouse dashboard monitoring sales transactions across product SKUs, payment networks, and daily order volume from May 1 to May 17, 2024. The report includes a global quantity range filter (0 ~ 100) for interactive slice-and-dice analysis inside the Databricks workspace.',
    businessObjective:
      'Monitor top revenue-generating products, payment channel distribution, and daily unit sales trends across the May 2024 sales window.',
    businessProblem:
      'Operational transaction tables needed a unified executive view to compare SKU revenue performance, payment method split, and sudden drops in daily order volume.',
    projectObjectives: [
      'Rank top SKUs by cumulative transaction total price.',
      'Quantify payment-network share across Mastercard, Amex, and Visa.',
      'Track daily order volume fluctuations using global dashboard quantity filters.'
    ],
    datasetInfo: {
      source: 'Databricks/Sales Project.pdf (First sales Dashboard / Sales Transaction Dashboard)',
      attribution: 'Databricks AI/BI Sample Retail Transaction Dataset (savdas45/Data-Analysis)',
      records: 'Aggregated transactional dataset filtered by quantity: 0 ~ 100',
      columns: 'product, total price, paymentMethod, quantity, date',
      timePeriod: 'May 01, 2024 – May 17, 2024',
      importantVariables: ['product', 'total price', 'paymentMethod', 'quantity', 'date'],
      dataTypes: 'Product & payment strings, currency/numeric totals, date timestamps'
    },
    tools: ['Databricks', 'Databricks AI/BI Dashboards', 'SQL Analytics', 'Global Dashboard Filters'],
    analyticsMethodology: {
      dataCollection: 'Ingested retail transaction tables into Databricks Lakehouse SQL tables.',
      dataCleaning: [
        'Configured a global dashboard filter on transaction quantity (0 ~ 100) to scope order sizes.',
        'Aggregated total price by product and quantity by transaction date in Databricks SQL.'
      ],
      eda: [
        'Built horizontal product ranking bars, a three-way card network donut chart, and a daily quantity time-series line plot.'
      ],
      statisticalAnalysis: null
    },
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
    aiWorkflow: [],
    limitations: [
      'Dashboard covers a 17-day sample window (May 01–17, 2024) without cost-of-goods margin fields.'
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
    id: 'python-world-population-eda',
    slug: 'world-population-eda-pandas',
    title: 'World Population Exploratory Data Analysis (Python & Pandas)',
    domain: 'Demographic Analytics',
    category: 'Python',
    filterTags: ['Python', 'Statistics'],
    platformType: 'python',
    featured: false,
    order: 14,
    shortDescription:
      'Conducted exploratory data analysis on 234 countries in Pandas, auditing missing values, computing multi-decade correlation heatmaps, and plotting continental population trends from 1970 to 2022.',
    detailedDescription:
      'An exploratory data analysis (EDA) Jupyter Notebook investigating global demographic growth across 234 countries and territories between 1970 and 2022. Using Pandas, Seaborn, and Matplotlib, the analysis audits schema completeness, evaluates inter-decade population correlations, compares continent-level mean population trajectories, and detects extreme country outliers.',
    businessObjective:
      'Understand historical population growth patterns, regional concentration, and feature correlations across global census snapshots (1970–2022).',
    businessProblem:
      'Multi-decade demographic tables contain missing census entries, wide numeric ranges (510 to 1.43B), and mixed data types that must be audited and visualized before modeling or policy analysis.',
    projectObjectives: [
      'Audit null counts across 17 columns and identify missing historical census entries.',
      'Rank countries by 2022 population and evaluate right-skewed distribution via boxplots.',
      'Plot continental population trajectories (1970–2022) and multi-decade numeric correlation heatmaps.'
    ],
    datasetInfo: {
      source: 'EDA_Proejct.ipynb (world_population.csv)',
      attribution: 'World Population Dataset (234 countries/territories, savdas45/Data-Analysis)',
      records: '234 countries and territories',
      columns: '17 columns (Rank, CCA3, Country, Capital, Continent, 1970–2022 Population, Area km², Density, Growth Rate, World Population Percentage)',
      timePeriod: '1970 – 2022 (8 census intervals)',
      importantVariables: ['Country', 'Continent', '2022 Population', '1970–2020 Population', 'Area (km²)', 'Density (per km²)', 'Growth Rate'],
      dataTypes: '12 float64 columns, 1 int64 column (Rank), 4 string columns'
    },
    tools: ['Python', 'Pandas', 'Seaborn', 'Matplotlib', 'Jupyter Notebook'],
    analyticsMethodology: {
      dataCollection: 'Loaded world_population.csv (234 rows × 17 columns) in Jupyter Notebook.',
      dataCleaning: [
        'Configured Pandas float formatting (%.2f) for readable inspection of large population numbers.',
        'Ran df.info(), df.describe(), df.isnull().sum(), and df.nunique() to identify missing census records (e.g., 7 missing in 2010/2000 Population, 4 missing in 2022 Population).',
        'Filtered numeric columns (select_dtypes("float")) for clean distribution and boxplot evaluation.'
      ],
      eda: [
        'Grouped records by Continent, computed mean historical population across all 8 census years, transposed the result, and plotted regional growth curves.',
        'Generated a wide multi-column boxplot (25x15) to visualize population skewness and outliers.'
      ],
      statisticalAnalysis: [
        'Computed numeric correlation matrix (df.corr(numeric_only=True)) and rendered an annotated Seaborn heatmap.'
      ]
    },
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
    aiWorkflow: [],
    limitations: [
      'Missing values in 1–7 territories per census snapshot and country-count weighting inside continent means.'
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
    id: 'python-data-cleaning',
    slug: 'customer-call-list-pandas-cleaning',
    title: 'Customer Call List Data Cleaning Pipeline (Python & Pandas)',
    domain: 'CRM Data Hygiene',
    category: 'Python',
    filterTags: ['Python'],
    platformType: 'python',
    featured: false,
    order: 15,
    shortDescription:
      'Cleaned a messy 21-row CRM export in Pandas using regex phone formatting, string stripping, address splitting, and outreach eligibility filtering down to 10 callable records.',
    detailedDescription:
      'A practical Python & Pandas data hygiene notebook converting a noisy customer outreach spreadsheet into a standardized, callable CRM list. Every transformation step—from duplicate removal to regex phone normalization and multi-column address parsing—is executed cleanly in Pandas.',
    businessObjective:
      'Deliver an outreach-ready customer call list containing valid, consistently formatted phone numbers and opt-in status.',
    businessProblem:
      'The raw Customer Call List.xlsx contained duplicate rows, an irrelevant column (Not_Useful_Column), punctuation artifacts in last names ("/White", "...Potter", "Flenderson_"), mixed phone delimiters ("123/643/9775", "876|678|3469", "N/a"), unsplit addresses, and Do-Not-Contact flags.',
    projectObjectives: [
      'Deduplicate CRM export rows and prune non-analytical fields.',
      'Normalize phone numbers into uniform XXX-XXX-XXXX formatting via regular expressions.',
      'Split Address strings into Street Address, State, and Zip Code and filter opt-out/unreachable records.'
    ],
    datasetInfo: {
      source: 'Data cleaning.ipynb (Customer Call List.xlsx)',
      attribution: 'CRM Call List Data Cleaning Notebook (savdas45/Data-Analysis)',
      records: '21 raw rows → 20 deduplicated → 10 callable final records',
      columns: '8 raw columns → 10 cleaned columns (added Street Address, State, Zip Code; dropped Not_Useful_Column)',
      timePeriod: 'Static CRM snapshot',
      importantVariables: ['CustomerID', 'First_Name', 'Last_Name', 'Phone_Number', 'Paying Customer', 'Do_Not_Contact', 'Street Address', 'State', 'Zip Code'],
      dataTypes: 'Integer CustomerID, formatted string columns'
    },
    tools: ['Python', 'Pandas', 'Regex (str.replace)', 'Jupyter Notebook'],
    analyticsMethodology: {
      dataCollection: 'Loaded Customer Call List.xlsx (21 raw rows × 8 columns) into Pandas.',
      dataCleaning: [
        'Removed duplicate row (CustomerID 1020 Anakin Skywalker) with df.drop_duplicates() and dropped Not_Useful_Column.',
        'Stripped leading/trailing punctuation ("...", "/", "_") from Last_Name using str.lstrip and str.strip.',
        'Removed non-alphanumeric characters from Phone_Number via regex [^a-zA-Z0-9], formatted valid 10-digit strings as XXX-XXX-XXXX, and cleared nan-- / Na-- artifacts.',
        'Split Address into Street Address, State, and Zip Code and dropped rows where Do_Not_Contact == "Y" or Phone_Number == "".'
      ],
      eda: ['Audited final 10 callable records confirming zero blank phones or Do-Not-Contact flags.'],
      statisticalAnalysis: null
    },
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
    aiWorkflow: [],
    limitations: ['Small illustrative 21-row CRM export focusing on rule-based Python hygiene.'],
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
    domain: 'Corporate Market Intelligence',
    category: 'Python',
    filterTags: ['Python', 'Automation'],
    platformType: 'python',
    featured: false,
    order: 16,
    shortDescription:
      'Scraped the Wikipedia Top 100 U.S. Companies by Revenue table using Requests and BeautifulSoup, parsed 7 structured attributes into Pandas, and exported a clean 100-row CSV dataset.',
    detailedDescription:
      'A Python data collection notebook demonstrating HTML table extraction using Requests and BeautifulSoup, schema validation, row-length guarding, and CSV export with Pandas.',
    businessObjective:
      'Automate extraction of ranked U.S. corporate revenue, growth, workforce size, and headquarters location into a structured CSV ready for analysis.',
    businessProblem:
      'Public web tables require programmatic parsing, whitespace stripping, and header alignment before they can be analyzed in Excel, SQL, or BI tools.',
    projectObjectives: [
      'Fetch public Wikipedia revenue rankings HTML safely using User-Agent headers and timeouts.',
      'Parse HTML rows cleanly into a validated 7-column Pandas DataFrame and export to CSV.'
    ],
    datasetInfo: {
      source: 'Web_Scrapping_Project.ipynb (Wikipedia: List of largest companies in the United States by revenue)',
      attribution: 'Wikipedia Public Corporate Revenue Table (savdas45/Data-Analysis)',
      records: '100 companies (Ranks 1–100)',
      columns: '7 columns: Rank, Name, Industry, Revenue (USD millions), Revenue growth, Employees, Headquarters',
      timePeriod: 'Snapshot at time of Wikipedia scrape',
      importantVariables: ['Rank', 'Name', 'Industry', 'Revenue (USD millions)', 'Revenue growth', 'Employees', 'Headquarters'],
      dataTypes: 'Parsed string fields exported to compny.csv'
    },
    tools: ['Python', 'BeautifulSoup', 'Requests', 'Pandas', 'Jupyter Notebook'],
    analyticsMethodology: {
      dataCollection: 'Fetched HTML DOM via requests.get() with custom User-Agent header and 20s timeout.',
      dataCleaning: [
        'Stripped HTML whitespace per cell and enforced exact 7-column alignment (if len(ind_row_data) == 7).',
        'Exported cleaned DataFrame to CSV with index=False.'
      ],
      eda: ['Inspected leading revenue firms (Walmart, Amazon, UnitedHealth Group, Apple) and trailing entries (Ranks 96–100).'],
      statisticalAnalysis: null
    },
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
df.to_csv("compny.csv", index=False)`,
    tablePreview: {
      caption: 'Sample Verified Rows Extracted from Notebook Output (Ranks 1–7 & 96–100)',
      headers: ['Rank', 'Name', 'Industry', 'Revenue ($M)', 'Growth', 'Employees', 'Headquarters'],
      rows: [
        ['1', 'Walmart', 'Retail', '680,985', '5.1%', '2,100,000', 'Bentonville, Arkansas'],
        ['2', 'Amazon', 'Retail and cloud computing', '637,959', '11.0%', '1,556,000', 'Seattle, Washington'],
        ['3', 'UnitedHealth Group', 'Healthcare', '400,278', '7.7%', '400,000', 'Minnetonka, Minnesota'],
        ['4', 'Apple', 'Technology', '391,035', '2.0%', '164,000', 'Cupertino, California'],
        ['5', 'CVS Health', 'Healthcare', '372,809', '4.2%', '259,500', 'Woonsocket, Rhode Island'],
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
    aiWorkflow: [],
    limitations: ['Point-in-time Wikipedia table scrape; string metrics require comma/% stripping before numeric plotting.'],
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
    domain: 'Data Visualization Comparison',
    category: 'Python',
    filterTags: ['Python', 'Statistics'],
    platformType: 'python',
    featured: false,
    order: 17,
    shortDescription:
      'Explored daily product ratings (Flavor, Texture, Overall) in Pandas and Matplotlib using 8 chart types—line, stacked bar, horizontal bar, scatter, histogram, boxplot, area, and pie.',
    detailedDescription:
      'A comparative data visualization notebook demonstrating Pandas built-in Matplotlib plotting APIs styled with ggplot on a 7-day Ice Cream Ratings dataset.',
    businessObjective:
      'Compare how different chart geometries represent trends, distributions, correlations, and composition across daily product quality scores.',
    businessProblem:
      'Selecting the right chart type is critical in reporting; plotting the same multi-metric rating table across 8 chart types reveals which encodings clarify versus obscure daily variation.',
    projectObjectives: [
      'Index daily rating observations by Date for consistent time-series alignment.',
      'Generate 8 distinct Matplotlib chart families and evaluate readability for stakeholder reporting.'
    ],
    datasetInfo: {
      source: 'Visualization.ipynb (Ice Cream Ratings.csv)',
      attribution: 'Product Rating Visualization Benchmark (savdas45/Data-Analysis)',
      records: '7 daily observation records (1/1/2022 – 1/7/2022)',
      columns: '4 columns: Date (index), Flavor Rating, Texture Rating, Overall Rating',
      timePeriod: 'January 1–7, 2022',
      importantVariables: ['Date', 'Flavor Rating', 'Texture Rating', 'Overall Rating'],
      dataTypes: 'Date index, normalized floating-point rating scores (0.0–1.0)'
    },
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter Notebook'],
    analyticsMethodology: {
      dataCollection: 'Loaded daily rating scores CSV in Pandas.',
      dataCleaning: [
        'Indexed the DataFrame by Date (df.set_index("Date")) so all Pandas plots align cleanly along the time axis.',
        'Applied Matplotlib ggplot styling for consistent gridlines and high-contrast series differentiation.'
      ],
      eda: [
        'Generated 8 distinct chart types directly via df.plot(): line chart, stacked vertical bar, horizontal bar, scatter plot, histogram (45 bins), boxplot, stacked area chart, and pie chart.'
      ],
      statisticalAnalysis: ['Compared metric spread and median quartile distributions across boxplots.']
    },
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
    aiWorkflow: [],
    limitations: ['Compact 7-day teaching sample intended for chart geometry comparison rather than broad consumer inference.'],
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

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function matchesCategory(project, filterCategory) {
  if (!filterCategory || filterCategory === 'All Projects') return true;
  if (filterCategory === 'Featured Projects') return Boolean(project.featured);
  return (
    project.category === filterCategory ||
    (Array.isArray(project.filterTags) && project.filterTags.includes(filterCategory))
  );
}

export function getCategoryCounts() {
  const counts = { 'All Projects': projects.length };
  for (const cat of PROJECT_CATEGORIES.slice(1)) {
    counts[cat] = projects.filter((p) => matchesCategory(p, cat)).length;
  }
  return counts;
}
