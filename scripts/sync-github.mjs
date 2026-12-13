/**
 * Development-time GitHub repository audit script.
 * Inspects https://github.com/savdas45/Data-Analysis without modifying it
 * and flags any files not yet linked in src/data/projects.js for manual review.
 */
import fs from 'node:fs';
import path from 'node:path';

const REPO_TREE_API = 'https://api.github.com/repos/savdas45/Data-Analysis/git/trees/main?recursive=1';
const projectsFile = path.resolve('src/data/projects.js');

async function main() {
  const res = await fetch(REPO_TREE_API, {
    headers: { 'User-Agent': 'savdasmer-portfolio-sync-check' }
  });

  if (!res.ok) {
    throw new Error(`GitHub API returned ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  const blobs = (data.tree || []).filter(
    (item) => item.type === 'blob' && !item.path.endsWith('README.md')
  );

  const projectsSource = fs.readFileSync(projectsFile, 'utf8');

  console.log(`Found ${blobs.length} project artifact files in savdas45/Data-Analysis:\n`);
  let untracked = 0;

  for (const item of blobs) {
    const encodedPath = encodeURI(item.path).replace(/%20/g, '%20');
    const filename = path.basename(item.path);
    const isReferenced =
      projectsSource.includes(item.path) ||
      projectsSource.includes(encodedPath) ||
      projectsSource.includes(filename);

    if (isReferenced) {
      console.log(`  [TRACKED]   ${item.path}`);
    } else {
      untracked++;
      console.log(`  [NEW/CHECK] ${item.path}`);
    }
  }

  console.log(`\nSummary: ${blobs.length - untracked} tracked, ${untracked} needing manual review.`);
}

main().catch((err) => {
  console.error('Sync check failed:', err.message);
  process.exit(1);
});
