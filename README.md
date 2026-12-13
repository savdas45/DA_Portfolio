# SavdasMer — Data Analyst Portfolio

A dedicated Data Analytics portfolio website for **SavdasMer**, built with React.js, Vite, JavaScript, Bootstrap 5, Bootstrap Icons, Custom CSS, and React Router DOM.

Every project, metric, SQL script, notebook output, and dashboard preview in this portfolio is sourced directly from the verified public analytics repository:
**https://github.com/savdas45/Data-Analysis**

## Features

- **Verified Analytics Showcase**: 11 projects across Excel, SQL / MySQL, Python / Pandas, Power BI, Tableau, and Databricks.
- **Dedicated Case Studies (`/projects/:slug`)**: Business problem, dataset metadata, cleaning steps, analytical methodology, observed findings vs. business recommendations, and downloadable artifacts.
- **Platform-Accurate Viewers**:
  - Excel PivotTable interactive segment explorer (`Bike_Sales_Project.xlsx`)
  - MySQL syntax-highlighted script viewer with copy-to-clipboard (`Layoffs_Project.sql`)
  - Power BI survey visual breakdown (`Survey_Proejct.pbix` / `Survey Proejct.xlsx`)
  - Databricks AI/BI dashboard report screenshots + PDF viewer & download
  - Python & Pandas Jupyter Notebook code, output tables, and Matplotlib/Seaborn charts
  - Tableau `.twbx` workbook structure, worksheets, and calculated field documentation
- **Light & Dark Themes**: Accessible WCAG-oriented color contrast with `localStorage` persistence.
- **Route Code Splitting & SEO**: Lazy-loaded routes, semantic HTML, per-page meta tags, `robots.txt`, `sitemap.xml`, and `vercel.json` SPA routing.

## Local Installation

### Prerequisites

- Node.js 20+ and npm 10+

### Setup

```bash
git clone <your-savdasmer-portfolio-repo-url>
cd savdasmer-portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build Check

```bash
npm run build
npm run preview
```

## Vercel Deployment Instructions

1. Push this `savdasmer-portfolio` repository to GitHub (keep it separate from `savdas45/Data-Analysis`).
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import `savdasmer-portfolio`.
4. Confirm build settings (auto-detected via Vite & `vercel.json`):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. `vercel.json` handles React Router client-side routing (`/(.*) -> /index.html`) and cache/security headers automatically.
6. Optional custom domain: Add your domain under **Project Settings → Domains** and update `public/sitemap.xml` and `public/robots.txt` with the final domain URL.

## Adding Future Projects

All projects are managed centrally in `src/data/projects.js`:

1. Add any public screenshots to `public/images/projects/` and optional downloadable files to `public/resources/`.
2. Append a new project object to the `projects` array in `src/data/projects.js` with `id`, `slug`, `title`, `category`, `platformType`, `shortDescription`, `detailedDescription`, `businessObjective`, `businessProblem`, `datasetInfo`, `tools`, `dataPreparation`, `methodology`, `findings`, `recommendations`, `githubUrl`, and `resources`.
3. Add the new `/projects/<slug>` URL to `public/sitemap.xml`.
4. Run `node scripts/sync-github.mjs` at any time during development to check `savdas45/Data-Analysis` for newly pushed files that are not yet tracked in `src/data/projects.js`.

## Owner Configuration Checklist (Pending Inputs)

Before sharing publicly with recruiters, update these items when ready:

1. **Resume PDF**: Place your verified Data Analyst resume at `public/resume.pdf` and set `resumeAvailable: true` in `src/data/profile.js`.
2. **Contact Information**: Add your verified `email`, `linkedinUrl`, and optional `contactFormEndpoint` (e.g., Formspree URL) in `src/data/profile.js`.
3. **Public BI Embeds (Optional)**: If you publish the Power BI report to Power BI Service or the Tableau `.twbx` workbooks to Tableau Public, add their public `dashboardUrl` and `embedUrl` to the corresponding entries in `src/data/projects.js`.
4. **Certifications (Optional)**: Add verified certifications to `certifications` in `src/data/profile.js`.
