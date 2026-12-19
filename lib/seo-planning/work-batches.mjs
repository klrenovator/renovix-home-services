// Offline review workload: exact shared paths only. Components are not duplicate decisions.
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

export function buildWorkBatches(candidates, overlapReport, batchSize = 20) {
  if (!Array.isArray(candidates) || !Array.isArray(overlapReport?.clusters) || overlapReport.errors?.length) throw new Error('Valid candidates and overlap report required');
  if (!Number.isSafeInteger(batchSize) || batchSize < 1 || batchSize > 100) throw new Error('Batch size must be an integer from 1 to 100');
  const byKey = new Map(candidates.map(c => [c.key, c]));
  if (byKey.size !== candidates.length) throw new Error('Candidate keys must be unique');
  const parent = new Map(candidates.map(c => [c.key, c.key]));
  const root = key => { let p = key; while (parent.get(p) !== p) p = parent.get(p); while (parent.get(key) !== key) { const next = parent.get(key); parent.set(key, p); key = next; } return p; };
  const union = (a, b) => { a = root(a); b = root(b); if (a !== b) parent.set(b, a); };
  const firstByPath = new Map();
  for (const candidate of candidates) {
    if (!Array.isArray(candidate.paths)) throw new Error('Candidate paths must be an array');
    for (const path of candidate.paths) {
      if (firstByPath.has(path)) union(firstByPath.get(path), candidate.key);
      else firstByPath.set(path, candidate.key);
    }
  }
  const grouped = new Map();
  for (const candidate of candidates) {
    const id = root(candidate.key);
    if (!grouped.has(id)) grouped.set(id, []);
    grouped.get(id).push(candidate);
  }
  const components = [...grouped.values()].map(items => {
    items.sort((a, b) => a.key.localeCompare(b.key));
    const paths = [...new Set(items.flatMap(item => item.paths))].sort();
    return { key: items[0].key, items, paths, kind: paths.length === 0 ? 'unmapped' : items.length > 1 ? 'shared' : 'single' };
  }).sort((a, b) => a.key.localeCompare(b.key));
  const componentByCandidate = new Map(components.flatMap(component => component.items.map(item => [item.key, component])));
  for (const cluster of overlapReport.clusters) {
    if (cluster.candidates.some(item => !byKey.has(item.key) || !byKey.get(item.key).paths.includes(cluster.path))) throw new Error('Overlap report does not match candidates');
  }
  for (const cluster of overlapReport.clusters) {
    const component = componentByCandidate.get(cluster.candidates[0]?.key);
    if (!component) throw new Error('Empty overlap cluster');
    (component.reviews ??= []).push({ path: cluster.path, status: !cluster.review ? 'Review needed' : cluster.reviewOutdated ? 'Review outdated' : `Declared: ${cluster.review.decision}` });
  }
  const counts = { candidates: candidates.length, components: components.length, shared: components.filter(c => c.kind === 'shared').length, single: components.filter(c => c.kind === 'single').length, unmapped: components.filter(c => c.kind === 'unmapped').length, sharedPaths: overlapReport.clusters.length };
  const sections = ['shared', 'single', 'unmapped'].map(kind => {
    const items = components.filter(c => c.kind === kind);
    const batches = [];
    for (let i = 0; i < items.length; i += batchSize) batches.push(items.slice(i, i + batchSize));
    return { kind, batches };
  });
  return { counts, sections, componentByCandidate };
}

export function renderWorkBatches(model) {
  const e = escapeHtml;
  const labels = { shared:'Shared-route groups', single:'Single linked candidates', unmapped:'Candidates without a mapped route' };
  const sections = model.sections.map(section => `<section><h2>${e(labels[section.kind])}</h2>${section.batches.map((batch, index) => `<details${index === 0 && section.kind === 'shared' ? ' open' : ''}><summary>Batch ${index + 1} · ${batch.length} review ${batch.length === 1 ? 'group' : 'groups'}</summary>${batch.map(component => `<article><h3>${e(component.key)}</h3><p><strong>Comparison routes:</strong> ${component.paths.length ? component.paths.map(path => `<code>${e(path)}</code>`).join(' · ') : 'None recorded — manual route research needed'}</p><p><strong>Shared-path review status:</strong> ${component.reviews?.length ? component.reviews.map(review => `${e(review.path)} — ${e(review.status)}`).join(' · ') : 'No shared-path review record'}</p><ul>${component.items.map(item => `<li><code>${e(item.key)}</code> — ${e(item.title)}</li>`).join('')}</ul><p class="action">Review intent and existing content; verify source evidence, business availability and language coverage. Record a human decision separately. No page is approved.</p></article>`).join('')}</details>`).join('') || '<p>No items in this category.</p>'}</section>`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SEO review work batches</title><style>body{max-width:1100px;margin:auto;padding:24px;font:16px/1.5 system-ui,sans-serif;color:#172c3d;background:#f5f8fa}h1{line-height:1.2}h2{margin-top:2em}details,article{background:white;border:1px solid #d4e0e5;border-radius:8px;padding:14px;margin:12px 0}summary{cursor:pointer;font-weight:700;color:#126355}code{overflow-wrap:anywhere}li{margin:.25em 0}.notice{background:#fff5df;border-left:4px solid #b97900;padding:12px}.action{color:#526575;font-size:.93em}.cards{display:flex;gap:12px;flex-wrap:wrap}.card{background:white;border:1px solid #d4e0e5;padding:12px;border-radius:8px;flex:1;min-width:150px}.card strong{display:block;font-size:1.5em}</style></head><body><h1>SEO review work batches</h1><p class="notice"><strong>Offline workload, not a page count or search-demand estimate.</strong> Shared groups use transitive exact route references only; unlinked and single-route candidates can still overlap. Batch order is alphabetical, not a priority score. No source, decision, approval, publication or indexing is created here. Counts can change on regeneration.</p><div class="cards">${Object.entries(model.counts).map(([key,value]) => `<div class="card">${e(key)}<strong>${e(value)}</strong></div>`).join('')}</div>${sections}<p>After review use the existing overlap decision workflow. Do not put confidential data in this tracked report.</p></body></html>`;
}
