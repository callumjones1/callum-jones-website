// Copies citation counts, totals and citations per year from Callum's public Google Scholar profile to data/citations.json.
//
//   node scripts/update-citations.mjs
//
// Scholar has no API. Its robots.txt allows profile pages (/citations?user=), so this makes one
// request a day. If Scholar refuses, the last good counts are kept, and the script only fails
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

// The six figures in the profile's table: citations, h-index and i10-index, each for all time and recent years.
function readTotals(page) {
  const n = [...page.matchAll(/gsc_rsb_std">(\d+)</g)].map((m) => Number(m[1]))
  const sinceYear = Number(page.match(/>Since (\d{4})</)?.[1])
  if (n.length !== 6 || !sinceYear) throw new Error('could not read the totals')
  const pair = (i) => ({ all: n[i], recent: n[i + 1] })
  return { sinceYear, totals: { citations: pair(0), hIndex: pair(2), i10Index: pair(4) } }
}

// Bars are matched to years by z-index (the first year has the highest), as years with no citations have no bar.
function readYears(page) {
  const years = [...page.matchAll(/class="gsc_g_t"[^>]*>(\d{4})</g)].map((m) => ({ year: Number(m[1]), count: 0 }))
  for (const [, z, count] of page.matchAll(/class="gsc_g_a"[^>]*z-index:(\d+)[^>]*><span class="gsc_g_al">(\d+)</g)) {
    const year = years[years.length - Number(z)]
    if (!year) throw new Error('could not read the citations per year')
    year.count = Number(count)
  }
  if (!years.some((y) => y.count)) throw new Error('could not read the citations per year')
  return years
}

async function fetchProfile() {
  const res = await fetch(PROFILE, { headers: { 'User-Agent': 'citation-count-updater/1.0' }, signal: AbortSignal.timeout(30000) })
  if (!res.ok) throw new Error(`Scholar answered ${res.status}`)
  const page = await res.text()
  const rows = [...page.matchAll(/class="gsc_a_at">(.*?)<\/a>.*?class="gsc_a_c"><a href="(?:[^"]*?cites=([\d,]+))?[^"]*"[^>]*>(\d*)<\/a>/gs)].map((m) => ({ title: clean(m[1]), cites: m[2], count: Number(m[3]) }))
  if (rows.some((r) => r.count && !r.cites)) throw new Error('could not read the cited-by links')
  if (!rows.some((r) => r.count)) throw new Error('no citation counts on the page')
  return { rows, ...readTotals(page), years: readYears(page) }
}

let profile
try {
  profile = await fetchProfile()
} catch (e) {
  const age = (Date.now() - Date.parse(previous.updated)) / 864e5
  console.log(`::warning::Citation counts not updated: ${e.message}. Keeping those from ${previous.updated || 'never'}.`)
  process.exit(age < STALE_DAYS ? 0 : 1)
}

const { rows, totals, sinceYear, years } = profile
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
  // `url` is Scholar's list of the works citing this one.
  if (key && row.count > (counts[key]?.count || 0)) counts[key] = { count: row.count, url: `https://scholar.google.com/scholar?oi=bibs&hl=en&cites=${row.cites}` }
}
// Unchanged figures are only re-dated weekly, to avoid a commit every day.
const figures = { totals, sinceYear, years, counts }
const { updated, ...before } = previous
if (JSON.stringify(figures) === JSON.stringify(before) && Date.now() - Date.parse(updated) < 7 * 864e5) {
  console.log(`No change since ${updated}`)
  process.exit(0)
}
await writeFile(FILE, JSON.stringify({ updated: new Date().toISOString().slice(0, 10), ...figures }, null, 2) + '\n')
console.log(`${Object.keys(counts).length} publications with citations`)
