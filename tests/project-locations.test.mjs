import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

function check(entry) {
  const dir = mkdtempSync(join(tmpdir(), 'project-location-'));
  try {
    const path = join(dir, 'projects.ts');
    writeFileSync(path, `export const projects = [${entry}];`);
    return spawnSync(process.execPath, ['scripts/verify-project-locations.mjs', path], { encoding: 'utf8' });
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
const base = 'slug: "test-project", status: "published"';
test('no location is pending, never claimed', () => {
  const result = check(`{ ${base} }`);
  assert.equal(result.status, 0); assert.match(result.stdout, /pending location evidence: 1/);
});
test('approximate location without evidence fails', () => {
  const result = check(`{ ${base}, location: { region: "kuala-lumpur", area: "mont-kiara" } }`);
  assert.equal(result.status, 1); assert.match(result.stderr, /missing job-specific verification/);
});
test('verified shape must refer to an existing area and valid date', () => {
  const evidence = 'verification: { source: "private record reference", reviewer: "editor", reviewedOn: "2026-12-09" }';
  assert.equal(check(`{ ${base}, location: { region: "kuala-lumpur", area: "mont-kiara", ${evidence} } }`).status, 0);
  assert.equal(check(`{ ${base}, location: { region: "kuala-lumpur", area: "not-a-real-place", ${evidence} } }`).status, 1);
  assert.equal(check(`{ ${base}, location: { region: "kuala-lumpur", verification: { source: "record", reviewer: "editor", reviewedOn: "2026-02-30" } } }`).status, 1);
});
