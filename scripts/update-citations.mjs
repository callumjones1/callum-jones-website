// Copies citation counts from Callum's public Google Scholar profile to data/citations.json.
//
//   node scripts/update-citations.mjs
//
// Scholar has no API. Its robots.txt allows profile pages (/citations?user=), so this makes one
// request a week. If Scholar refuses, the last good counts are kept, and the script only fails
// once they are more than STALE_DAYS old.
import { readFile, writeFile } from 'node:fs/promises'

const PROFILE = 'https://scholar.google.com/citations?user=cMMHblEAAAAJ&hl=en&pagesize=100'
const FILE = 'data/citations.json'
const STALE_DAYS = 60

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ' }
const clean = (s) =>
  s.replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(n)).replace(/&(\w+);/g, (m, n) => ENTITIES[n] ?? m)
const words = (s) => new Set(clean(s).normalize('NFKD').toLowerCase().replace(/[‘’'\u0300-\u036f]/g, '').match(/[a-z0-9]+/g))

// Share of words two titles have in common, which allows for typos and missing subtitles on Scholar.
function similarity(a, b) {
  const shared = [...a].filter((w) => b.has(w)).length
  const shorter = Math.min(a.size, b.size)
  return Math.max(shared / (a.size + b.size - shared), shorter >= 6 && shared === shorter ? 0.9 : 0)
}

const previous = JSON.parse(await readFile(FILE, 'utf8').catch(() => '{"updated":"","counts":{}}'))

async function fetchRows() {
  const res = await fetch(PROFILE, { headers: { 'User-Agent': 'citation-count-updater/1.0' }, signal: AbortSignal.timeout(30000) })
  if (!res.ok) throw new Error(`Scholar answered ${res.status}`)
  const page = await res.text()
  const rows = [...page.matchAll(/class="gsc_a_at">(.*?)<\/a>.*?class="gsc_a_ac[^"]*">(\d*)<\/a>/gs)].map((m) => ({ title: clean(m[1]), count: Number(m[2]) }))
  if (!rows.some((r) => r.count)) throw new Error('no citation counts on the page')
  return rows
}

let rows
try {
  rows = await fetchRows()
} catch (e) {
  const age = (Date.now() - Date.parse(previous.updated)) / 864e5
  console.log(`::warning::Citation counts not updated: ${e.message}. Keeping those from ${previous.updated || 'never'}.`)
  process.exit(age < STALE_DAYS ? 0 : 1)
}

const { papers } = JSON.parse(await readFile('data/publications.json', 'utf8'))
const entries = papers.flatMap((s) => s.items)
const counts = {}
for (const row of rows.filter((r) => r.count)) {
  // Ties go to the entry with a link, so an in-press chapter does not take its preprint's count.
  const [best] = entries
    .map((e) => ({ e, score: similarity(words(row.title), words(e.title)) + (e.url ? 0.001 : 0) }))
    .sort((a, b) => b.score - a.score)
  const key = best.score >= 0.75 && (best.e.url || best.e.title)
  console.log(`${key ? 'OK  ' : 'SKIP'} ${row.count} | ${row.title}${key ? ` -> ${best.e.title}` : ''}`)
  if (key) counts[key] = Math.max(counts[key] || 0, row.count)
}
await writeFile(FILE, JSON.stringify({ updated: new Date().toISOString().slice(0, 10), counts }, null, 2) + '\n')
console.log(`${Object.keys(counts).length} publications with citations`)
