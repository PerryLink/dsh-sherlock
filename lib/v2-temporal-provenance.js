import { createHash } from 'node:crypto';

export const SHERLOCK_WORKBENCH_SUBTITLE = 'Temporal Evidence & Timeline Conflict Workbench';

/**
 * 4-tier Provenance Weight for Five Clocks temporal evidence.
 * Tier 1 (highest): signed archive / Wayback CDX / cryptographic timestamp.
 * Tier 2: embedded document metadata (PDF XMP / JSON-LD datePublished).
 * Tier 3: origin HTTP Last-Modified (direct origin, no CDN rewrite).
 * Tier 4 (lowest): CDN/proxy-rewritten Last-Modified or unverified heuristic.
 *
 * @param {{ sourceType: string, viaCdnProxy?: boolean }} input
 */
export function assignProvenanceTier({ sourceType, viaCdnProxy = false }) {
  const src = String(sourceType || '').toLowerCase();
  if (src === 'wayback-cdx' || src === 'signed-timestamp') {
    return { tier: 1, weight: 1.0, downgraded: false };
  }
  if (src === 'pdf-xmp' || src === 'json-ld' || src === 'html-meta') {
    return { tier: 2, weight: 0.8, downgraded: false };
  }
  if (src === 'http-last-modified') {
    if (viaCdnProxy) {
      return { tier: 4, weight: 0.25, downgraded: true, reason: 'cdn_proxy_last_modified_forged_risk' };
    }
    return { tier: 3, weight: 0.6, downgraded: false };
  }
  return { tier: 4, weight: 0.2, downgraded: false };
}

/**
 * Computes a deterministic `manifest.sha256` digest list for evidence items.
 *
 * @param {Array<{ id: string, content: string | Buffer }>} items
 */
export function computeEvidenceManifestSha256(items) {
  const lines = [...items]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((item) => {
      const digest = createHash('sha256').update(item.content).digest('hex');
      return `${digest}  ${item.id}`;
    });
  const manifestText = `${lines.join('\n')}\n`;
  const manifestDigest = createHash('sha256').update(manifestText, 'utf8').digest('hex');
  return { manifestText, manifestDigest, count: lines.length };
}

/**
 * O(n log n) Sort + Sweep Line conflict detector for overlapping timeline intervals
 * belonging to mutually incompatible claims (no custom Interval Tree required).
 *
 * @param {Array<{ id: string, entity: string, claim: string, startMs: number, endMs: number }>} intervals
 */
export function detectTimelineConflictsSweepLine(intervals) {
  if (!Array.isArray(intervals) || intervals.length < 2) return [];

  /** @type {Array<{ time: number, kind: number, item: typeof intervals[0] }>} */
  const events = [];
  for (const item of intervals) {
    if (item.endMs < item.startMs) continue;
    events.push({ time: item.startMs, kind: 1, item }); // start
    events.push({ time: item.endMs, kind: 0, item });   // end processed before start at exact boundary
  }

  events.sort((a, b) => (a.time !== b.time ? a.time - b.time : a.kind - b.kind));

  /** @type {Map<string, typeof intervals[0]>} */
  const active = new Map();
  /** @type {Array<{ entity: string, a: string, b: string, overlapStartMs: number, overlapEndMs: number }>} */
  const conflicts = [];

  for (const ev of events) {
    if (ev.kind === 0) {
      active.delete(ev.item.id);
      continue;
    }
    for (const other of active.values()) {
      if (other.entity === ev.item.entity && other.claim !== ev.item.claim) {
        const overlapStartMs = Math.max(other.startMs, ev.item.startMs);
        const overlapEndMs = Math.min(other.endMs, ev.item.endMs);
        if (overlapEndMs > overlapStartMs) {
          conflicts.push({
            entity: ev.item.entity,
            a: other.id,
            b: ev.item.id,
            overlapStartMs,
            overlapEndMs,
          });
        }
      }
    }
    active.set(ev.item.id, ev.item);
  }

  return conflicts;
}
