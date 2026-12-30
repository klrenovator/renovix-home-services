import { createHash } from 'node:crypto';

/** Exact assistant-triaged source lines for the lexical urgency audit.
 *
 * A line is eligible only while its whole file matches the recorded SHA-256.
 * This is a narrow review record bound to exact text, NOT a claim detector,
 * factual verification, or independent safety/editorial approval.
 */
export const ALLOWED_REVIEW_REASONS = Object.freeze([
  'safety-or-neutral-context',
  'owner-scoped-emergency-plumbing',
  'owner-scoped-emergency-terms',
]);

const ALLOWED = new Set(ALLOWED_REVIEW_REASONS);

export function validateUrgencyReviewManifest(manifest) {
  if (!manifest || typeof manifest !== 'object' || manifest.version !== 1) return false;
  if (typeof manifest.review !== 'string' || manifest.review.trim().length === 0) return false;
  if (!Array.isArray(manifest.allowedReasons) || manifest.allowedReasons.length !== ALLOWED.size) return false;
  if (new Set(manifest.allowedReasons).size !== ALLOWED.size) return false;
  if (!manifest.allowedReasons.every((reason) => ALLOWED.has(reason))) return false;
  const files = manifest.files;
  if (!files || typeof files !== 'object' || Array.isArray(files)) return false;
  for (const [file, record] of Object.entries(files)) {
    if (typeof file !== 'string' || file.length === 0 || file.startsWith('/') || file.includes('..')) return false;
    if (!record || typeof record !== 'object' || !/^[0-9a-f]{64}$/.test(record.sha256 ?? '')) return false;
    if (!Array.isArray(record.lines) || record.lines.length === 0) return false;
    const seen = new Set();
    for (const entry of record.lines) {
      if (!entry || typeof entry !== 'object') return false;
      if (!ALLOWED.has(entry.reason)) return false;
      if (typeof entry.text !== 'string' || entry.text.trim().length === 0) return false;
      if (entry.text !== entry.text.trim() || seen.has(entry.text)) return false;
      seen.add(entry.text);
    }
  }
  return Object.keys(files).length > 0;
}

export function reviewedUrgencyLine(file, source, line, manifest) {
  if (!validateUrgencyReviewManifest(manifest)) return false;
  if (typeof file !== 'string' || typeof source !== 'string' || typeof line !== 'string') return false;
  const record = manifest.files[file];
  if (!record) return false;
  if (createHash('sha256').update(source, 'utf8').digest('hex') !== record.sha256) return false;
  const trimmed = line.trim();
  return record.lines.some((entry) => entry.text === trimmed);
}
