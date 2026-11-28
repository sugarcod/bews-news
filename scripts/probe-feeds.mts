/**
 * Probe RSS/Atom URLs the same way the hourly GitHub Actions sync does
 * (src/core/http.ts User-Agent fallback + rss-parser).
 *
 *   node scripts/probe-feeds.mts            # every source in SOURCES
 *   node scripts/probe-feeds.mts --new      # only the newly added ids below
 */
import { fetchText } from '../src/core/http.ts';
import { SOURCES } from '../src/core/feeds.ts';
import Parser from 'rss-parser';

const NEW_IDS = new Set([
  'kan', 'n12', 'walla', 'haaretz-he', 'themarker', 'ynet-health', 'kikar', 'israelhayom',
  'haaretz-en', 'jns', 'dw-en', 'almonitor', 'aljazeera', 'ars', 'bbc-health',
]);

const onlyNew = process.argv.includes('--new');
const sources = onlyNew ? SOURCES.filter((s) => NEW_IDS.has(s.id)) : SOURCES;
const parser = new Parser({ customFields: { item: ['content:encoded', 'description'] } });
const now = Date.now();

type Row = { id: string; ok: boolean; items: number; recent: number; ageH: string; full: number; ms: number; error: string; title: string };
const rows: Row[] = [];

async function probe(id: string, url: string) {
  const t0 = Date.now();
  try {
    const { text } = await fetchText(url, 18_000, 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8');
    if (!/<rss|<feed[\s>]|<\?xml/i.test(text.slice(0, 4000))) {
      rows.push({ id, ok: false, items: 0, recent: 0, ageH: '-', full: 0, ms: Date.now() - t0, error: 'not-xml', title: '' });
      return;
    }
    const feed = await parser.parseString(text.replace(/^\uFEFF/, '').trim());
    const items = feed.items || [];
    const dates = items.map((it) => Date.parse(it.isoDate || it.pubDate || '')).filter(Number.isFinite);
    const newest = dates.length ? Math.max(...dates) : 0;
    const recent = items.filter((it) => {
      const t = Date.parse(it.isoDate || it.pubDate || '');
      return Number.isFinite(t) && now - t < 3 * 86400_000;
    }).length;
    const full = items.filter((it) => String((it as { 'content:encoded'?: string })['content:encoded'] || it.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length > 400).length;
    rows.push({
      id, ok: true, items: items.length, recent,
      ageH: newest ? ((now - newest) / 3600_000).toFixed(1) : '-',
      full, ms: Date.now() - t0, error: '',
      title: (items[0]?.title || '').replace(/\s+/g, ' ').slice(0, 70),
    });
  } catch (e) {
    rows.push({ id, ok: false, items: 0, recent: 0, ageH: '-', full: 0, ms: Date.now() - t0, error: (e as Error).message.replace(/\s+/g, ' '), title: '' });
  }
}

const queue = sources.map((s) => ({ id: s.id, url: s.url }));
await Promise.all(Array.from({ length: 8 }, async () => {
  while (queue.length) {
    const s = queue.shift()!;
    await probe(s.id, s.url);
  }
}));

console.log('id\tok\titems\trecent3d\tage\trssFull\tms\terror\ttitle');
for (const r of rows) {
  console.log(`${r.id}\t${r.ok ? 'OK' : 'FAIL'}\t${r.items}\t${r.recent}\t${r.ageH}h\t${r.full}\t${r.ms}\t${r.error}\t${r.title}`);
}
const failed = rows.filter((r) => !r.ok || r.recent === 0);
if (failed.length) {
  console.log(`\n${failed.length} problem(s): ${failed.map((r) => `${r.id} (${r.error || 'no items in last 3d'})`).join(', ')}`);
  if (onlyNew if (onlyNew && failed.some((r) => !r.ok)) process.exit(1);if (onlyNew && failed.some((r) => !r.ok)) process.exit(1); failed.some((r) => !r.ok)) { console.log("PROBE_FAILED"); process.exit(1); }
}
