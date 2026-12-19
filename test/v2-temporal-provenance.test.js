import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SHERLOCK_WORKBENCH_SUBTITLE,
  assignProvenanceTier,
  computeEvidenceManifestSha256,
  detectTimelineConflictsSweepLine,
} from '../lib/v2-temporal-provenance.js';

test('assignProvenanceTier downgrades CDN/proxy Last-Modified to tier 4', () => {
  assert.equal(SHERLOCK_WORKBENCH_SUBTITLE, 'Temporal Evidence & Timeline Conflict Workbench');
  assert.equal(assignProvenanceTier({ sourceType: 'wayback-cdx' }).tier, 1);
  assert.equal(assignProvenanceTier({ sourceType: 'pdf-xmp' }).tier, 2);
  assert.equal(assignProvenanceTier({ sourceType: 'http-last-modified', viaCdnProxy: false }).tier, 3);
  const cdn = assignProvenanceTier({ sourceType: 'http-last-modified', viaCdnProxy: true });
  assert.equal(cdn.tier, 4);
  assert.equal(cdn.downgraded, true);
});

test('computeEvidenceManifestSha256 produces deterministic sha256 manifest', () => {
  const m1 = computeEvidenceManifestSha256([
    { id: 'b.html', content: 'beta' },
    { id: 'a.html', content: 'alpha' },
  ]);
  const m2 = computeEvidenceManifestSha256([
    { id: 'a.html', content: 'alpha' },
    { id: 'b.html', content: 'beta' },
  ]);
  assert.equal(m1.manifestDigest, m2.manifestDigest);
  assert.equal(m1.count, 2);
});

test('detectTimelineConflictsSweepLine detects overlapping conflicting claims in O(n log n)', () => {
  const conflicts = detectTimelineConflictsSweepLine([
    { id: 'ev1', entity: 'alice', claim: 'in-beijing', startMs: 100, endMs: 300 },
    { id: 'ev2', entity: 'alice', claim: 'in-london', startMs: 200, endMs: 400 },
    { id: 'ev3', entity: 'alice', claim: 'in-tokyo', startMs: 400, endMs: 500 },
  ]);
  assert.equal(conflicts.length, 1);
  assert.equal(conflicts[0].a, 'ev1');
  assert.equal(conflicts[0].b, 'ev2');
  assert.equal(conflicts[0].overlapStartMs, 200);
  assert.equal(conflicts[0].overlapEndMs, 300);
});
