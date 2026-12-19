/** Type-specific prompts for an editor; never publication-ready content. */
export const BRIEF_TYPES = Object.freeze({
  service: ['Verified service scope and exclusions', 'Customer needs and property suitability', 'How assessment and quotation work', 'Relevant safety and approvals'],
  'sub-service': ['Precise scope and exclusions', 'Suitable conditions and alternatives', 'Inspection and work sequence', 'Cost factors and verified capabilities'],
  location: ['Cited local property characteristics', 'Confirmed service coverage and limitations', 'Relevant property problems and local requirements', 'Local FAQs and contextual links'],
  'service-location': ['Evidence of distinct local search intent', 'Confirmed location-specific service availability', 'Genuinely local constraints and customer needs', 'Related existing service and location guides'],
  problem: ['Symptoms and safe initial observations', 'Possible causes and limits of diagnosis', 'Professional assessment and repair options', 'Cost factors and preventive maintenance'],
  solution: ['Problem the solution addresses and alternatives', 'Suitability and limitations', 'Professional assessment and safe work scope', 'Maintenance and cost factors'],
  property: ['Property-specific needs and access', 'Building management and applicable approvals', 'Suitable services and common problems', 'Relevant planning and quotation factors'],
  commercial: ['Business and site requirements', 'Operational access and scheduling constraints', 'Confirmed commercial service scope', 'Applicable approvals and safety considerations'],
  pricing: ['Scope and exclusions affecting cost', 'Labour, materials and accessibility factors', 'Verified pricing catalogue references if appropriate', 'Quotation and unforeseen-work explanation'],
  comparison: ['Options and decision criteria', 'Evidence-supported suitability and limitations', 'Maintenance, installation and cost factors', 'When professional assessment helps'],
  material: ['Material properties and sources', 'Suitable uses and limitations', 'Installation and maintenance considerations', 'Compatibility and brand neutrality'],
  blog: ['Question and concise answer', 'Distinct reader problem and useful explanation', 'Evidence, examples and limitations', 'Natural links to relevant services'],
  guide: ['Reader goal and prerequisites', 'Ordered planning or assessment steps', 'Safety, approvals and common mistakes', 'Useful next actions and service links'],
  faq: ['Specific question and direct answer', 'Relevant caveats and evidence', 'When professional assessment is appropriate', 'Link to the authoritative detailed page'],
  'case-study': ['Verified project and permission', 'Documented scope, condition and process', 'Genuine photographs and location only if verified', 'Factual outcome and privacy-safe CTA'],
  maintenance: ['What to monitor and why', 'Safe routine care within product guidance', 'Warning signs and professional escalation', 'Long-term planning and cost factors'],
});
const slug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const line = value => String(value ?? '').replace(/[\r\n]+/g, ' ').trim();

/** Render an incomplete brief from actual record fields; do not invent facts. */
export function renderEditorialBrief(record, type) {
  if (!record || !slug(record.id)) throw new Error('Valid opportunity id required');
  if (!Object.hasOwn(BRIEF_TYPES, type)) throw new Error(`Unsupported template type: ${type}`);
  if (typeof record.title !== 'string' || !record.title.trim()) throw new Error('Opportunity title required');
  const placeholders = BRIEF_TYPES[type].map(heading => `### ${heading}\n\n- [ ] Editor to research and write original, sourced content.\n`).join('\n');
  const langs = ['English (en-MY)', 'Bahasa Malaysia (ms-MY)', 'Chinese (zh-MY)'].map(language => `### ${language}\n\n- Localized title, description and H1: **verify and complete**\n- Content and FAQs: **check any existing draft; complete and review**\n- Professional language reviewer and date: **pending**\n`).join('\n');
  return `# Editorial brief: ${line(record.title)}\n\n**DRAFT BRIEF — NOT APPROVED, NOT A PUBLIC PAGE.**\n\n- Master ID: \`${record.id}\`\n- Template: \`${type}\`\n- Existing planning status: ${line(record.status) || 'unknown'}\n- Search intent (planning): ${line(record.searchIntent) || 'unknown'}\n- Source: ${line(record.source) || 'unknown'}\n- Existing related target for overlap review: ${line(record.existingTarget) || 'none recorded'}\n- Existing draft reference: ${line(record.locales?.en?.contentRef) || 'none recorded'}\n- Planning notes: ${line(record.notes) || 'none recorded'}\n\n## Intent and evidence gate\n\n- [ ] Research genuine customer intent and name sources; do not invent search metrics.\n- [ ] Compare existing pages and decide whether to improve an existing URL or justify a distinct page.\n- [ ] Confirm service and geographic availability with the business where claims are commercial.\n- [ ] Record independent sources and a unique value proposition.\n\n## Content requirements\n\n${placeholders}\n## Localized versions\n\n${langs}\n## Publication checklist\n\n- [ ] Substantive, original answers; no keyword stuffing or doorway pages.\n- [ ] Technical review including qualified electrical work and structural approvals when relevant.\n- [ ] Honest pricing, project evidence, brand references and location claims only when verified.\n- [ ] Relevant internal links, contextual CTA and truthful media/alt text.\n- [ ] Self-canonical, reciprocal hreflang and sitemap inclusion only for actual approved language URLs.\n- [ ] All critical checks pass and human quality score is at least 85/100.\n\nThis file is a planning aid. It does not create routes, generate finished copy, change the approval state, publish or index a page.\n`;
}
