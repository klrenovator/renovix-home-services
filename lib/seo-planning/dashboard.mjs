import { summarize, publicationReadiness, validateInventory, LANGUAGES } from './workflow.mjs';
import { checkExistingTargets } from './sitemap-inventory.mjs';
import { validateTaxonomy } from './taxonomy.mjs';
import { validateProblems } from './problem-library.mjs';
import { validateLocations } from './location-planning.mjs';
import { validateCostTopics } from './cost-topics.mjs';
import { validatePropertyTopics } from './property-topics.mjs';
import { validateRouteCollisions } from './route-collisions.mjs';
import { validateResearchEvidence } from './research-evidence.mjs';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const count = items => items.reduce((sum, row) => sum + row.items.length, 0);

/** All counters below are dataset counts, never live Search Console measurements. */
export function dashboardModel({opportunities, existing, taxonomy, problems, locations, costs, properties, researchEvidence}) {
  if (!Array.isArray(opportunities) || !Array.isArray(existing?.records)) throw new Error('Missing planning records or existing sitemap inventory');
  const errors = [
    ...validateInventory(opportunities), ...checkExistingTargets(opportunities,existing), ...validateRouteCollisions(opportunities,existing),
    ...validateTaxonomy(taxonomy,existing), ...validateProblems(problems,existing),
    ...validateLocations(locations,existing), ...validateCostTopics(costs,existing), ...validatePropertyTopics(properties,existing), ...validateResearchEvidence(researchEvidence,opportunities),
  ];
  if (errors.length) throw new Error(`Invalid dataset:\n${errors.join('\n')}`);
  return {
    existingGroups: existing.records.length,
    existingUrls: existing.records.reduce((n, row) => n + Object.keys(row.paths).length, 0),
    planning: summarize(opportunities),
    datasets: {serviceTopics:count(taxonomy.categories), problemTopics:count(problems.categories), localityNames:locations.locations.length, costTopics:costs.topics.length, propertyTopics:properties.topics.length, researchEvidenceDeclarations:researchEvidence.length},
    opportunities: opportunities.map(record => ({
      id: record.id, title:record.title, status:record.status, category:record.category,
      existingTarget:record.existingTarget, locales:Object.fromEntries(LANGUAGES.map(lang => {
        const item = record.locales?.[lang];
        return [lang, item?.reviewed === true && item.reviewer && item.reviewedOn ? 'Reviewed (declared)' : item?.contentRef ? 'Draft; review pending' : 'Not drafted'];
      })),
      readiness:publicationReadiness(record),
    })),
  };
}

/** Static report, no client scripts, external resources, forms or publication action. */
export function renderDashboard(model) {
  const e = escapeHtml;
  const cards = [
    ['Existing route groups', model.existingGroups], ['Existing localized URLs',model.existingUrls],
    ['Planning records',model.planning.masters], ['Draft records',model.planning.statuses.draft],
    ['Awaiting review',model.planning.statuses.in_review], ['Approved records',model.planning.statuses.approved],
    ['Planning records marked published',model.planning.statuses.published], ['Excluded records',model.planning.statuses.excluded],
  ].map(([label, value]) => `<div class="card"><span>${e(label)}</span><strong>${e(value)}</strong></div>`).join('');
  const datasetRows = Object.entries(model.datasets).map(([name, num]) => `<tr><th>${e(name)}</th><td>${e(num)}</td></tr>`).join('');
  const rows = model.opportunities.map(item => {
    const checks = item.readiness.errors.length
      ? `<details><summary>${item.readiness.errors.length} outstanding</summary><ul>${item.readiness.errors.map(error => `<li>${e(error)}</li>`).join('')}</ul></details>`
      : 'Fields complete; independent review required';
    const locales = LANGUAGES.map(l => `${l.toUpperCase()}: ${item.locales[l]}`).join(' · ');
    return `<tr><td><strong>${e(item.title)}</strong><br><small>${e(item.id)}</small></td><td>${e(item.category)}</td><td>${e(item.status)}</td><td>${e(locales)}</td><td>${e(item.existingTarget ?? 'Not mapped')}</td><td>${checks}</td></tr>`;
  }).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Renovix SEO planning dashboard</title><style>
:root{color-scheme:light;--ink:#192c3e;--muted:#526575;--border:#d9e2e8;--bg:#f4f7f9;--accent:#117065}*{box-sizing:border-box}body{margin:0;font:15px/1.5 system-ui,sans-serif;color:var(--ink);background:var(--bg)}main{max-width:1440px;margin:auto;padding:32px 20px 64px}h1,h2{line-height:1.2}h1{margin:8px 0;font-size:clamp(1.8rem,4vw,2.5rem)}h2{margin-top:36px}p{color:var(--muted)}.eyebrow{font-weight:700;text-transform:uppercase;letter-spacing:.1em;font-size:.75rem;color:var(--accent)}.notice{border-left:4px solid #c78a26;background:#fff8e8;padding:14px 18px;margin:24px 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px}.card{border:1px solid var(--border);border-radius:12px;background:#fff;padding:16px}.card span{display:block;color:var(--muted)}.card strong{display:block;font-size:1.8rem}.table-wrap{overflow-x:auto;background:white;border:1px solid var(--border);border-radius:12px}table{width:100%;border-collapse:collapse;min-width:900px}th,td{text-align:left;padding:12px 14px;border-bottom:1px solid var(--border);vertical-align:top}th{background:#edf4f3}small{color:var(--muted)}summary{cursor:pointer;color:var(--accent);font-weight:600}ul{padding-left:20px}code{overflow-wrap:anywhere}@media(max-width:600px){main{padding:22px 14px}.grid{grid-template-columns:repeat(2,1fr)}}
</style></head><body><main><div class="eyebrow">Renovix · editorial planning</div><h1>SEO planning dashboard</h1><p>Offline snapshot of repository data. Run the dashboard command again after changes.</p><div class="notice"><strong>Not live production or Search Console data.</strong> Existing URL counts come from the local build sitemap. Planning statuses are declarations, not proof of deployment or indexing. Topic datasets overlap; never add their counts together or treat them as approved pages. No new page is published by this report.</div><section aria-label="Overview" class="grid">${cards}</section><h2>Topic research datasets</h2><p>Research subjects, not approved pages. Confirm availability, uniqueness and demand before drafting.</p><div class="table-wrap"><table><thead><tr><th>Dataset</th><th>Records</th></tr></thead><tbody>${datasetRows}</tbody></table></div><h2>Master planning records</h2><p>Automated checks validate declared fields only; technical accuracy, service capability and professional language reviews require humans. Existing target is a comparison reference, not an approved new URL.</p><div class="table-wrap"><table><thead><tr><th>Topic</th><th>Type</th><th>Status</th><th>Languages</th><th>Related existing URL</th><th>Review requirements</th></tr></thead><tbody>${rows}</tbody></table></div></main></body></html>`;
}
