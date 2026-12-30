import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('authority audit never reports a clean pattern scan when that scan has findings', () => {
  const run = spawnSync(process.execPath, ['scripts/audit-authority.mjs'], {encoding:'utf8'});
  assert.equal(run.error, undefined);
  const output = run.stdout + run.stderr;
  const claimFinding = /makes a "[^"]+" claim:/.test(output);
  const urgencyFinding = /uses urgency language outside the audited triage contexts/.test(output);
  const claimsClean = output.includes('The configured authority-claim patterns found no unallowed matches');
  const urgencyClean = output.includes('No unreviewed urgency matches outside the legacy allowlist or exact assistant source-context review');
  assert.equal(claimsClean, !claimFinding);
  assert.equal(urgencyClean, !urgencyFinding);
  assert.doesNotMatch(output, /OK\s+No guarantee, 24\/7/);
  assert.doesNotMatch(output, /OK\s+Urgency language appears only/);
  if (claimFinding || urgencyFinding) assert.equal(run.status, 1);
});
