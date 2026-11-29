// Prints a short Lighthouse summary per page (scores + the main timings) into the CI log.
import { readFile } from 'node:fs/promises';

const manifest = JSON.parse(await readFile('.lighthouseci/manifest.json', 'utf8'));
for (const run of manifest) {
  const lhr = JSON.parse(await readFile(run.jsonPath, 'utf8'));
  const c = lhr.categories;
  const a = lhr.audits;
  const pct = (k) => Math.round(c[k].score * 100);
  console.log(
    `${new URL(run.url).pathname.padEnd(14)} perf ${pct('performance')} | a11y ${pct('accessibility')} | bp ${pct('best-practices')} | seo ${pct('seo')} | ` +
      `FCP ${a['first-contentful-paint'].displayValue} LCP ${a['largest-contentful-paint'].displayValue} TBT ${a['total-blocking-time'].displayValue} CLS ${a['cumulative-layout-shift'].displayValue}`,
  );
  const lcpEl = a['largest-contentful-paint-element']?.details?.items?.[0]?.items?.[0]?.node?.snippet;
  if (lcpEl) console.log(`   LCP element: ${lcpEl.slice(0, 140)}`);
  for (const id of ['render-blocking-resources', 'font-display', 'unused-css-rules', 'total-byte-weight']) {
    if (a[id] && a[id].score !== null && a[id].score < 1) console.log(`   ${id}: ${a[id].displayValue ?? ''}`);
  }
}
