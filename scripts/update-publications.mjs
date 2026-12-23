// Finds new publications and adds them to data/publications.json.
//
//   node scripts/update-publications.mjs [--dry-run] [--data <dir>] [--report <file>]
//
// Sources: ORCID, OpenAlex (by ORCID) and recent Crossref records naming a regular
// co-author. "Callum Jones" is a common name and OpenAlex mixes in other people's
// papers, so a work is only added if it is on the ORCID record, carries the ORCID at
// Crossref, or shares co-authors with the existing list. Everything else goes to the
// report once, and its id is kept in data/publications-review.json so it is not
// raised again.
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ORCID = '0000-0002-4269-4827'
const LOOKBACK_DAYS = 200
const args = process.argv.slice(2)
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined)
const dryRun = args.includes('--dry-run')
const dataDir = option('--data') || 'data'
const pubsFile = path.join(dataDir, 'publications.json')
const reviewFile = path.join(dataDir, 'publications-review.json')

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function getJson(url) {
  for (let attempt = 1; ; attempt++) {
    let status = 'network error'
    try {
      const res = await fetch(url, {
        headers: { Accept: 'application/json', 'User-Agent': 'publication-list-updater/1.0' },
        signal: AbortSignal.timeout(30000),
      })
      if (res.ok) return await res.json()
      if (res.status === 404) return null
      status = res.status
    } catch (e) {
      status = e.message
    }
    if (attempt === 4) throw new Error(`${url} failed: ${status}`)
    await sleep((status === 429 ? 15000 : 2000) * attempt)
  }
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const clean = (s = '') =>
  s.replace(/<[^>]+>/g, '').replace(/&(\w+);/g, (m, n) => ENTITIES[n] ?? m).replace(/\s+/g, ' ').trim()
const normDoi = (s = '') => s.toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, '').trim()
const normTitle = (s) => clean(s).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '')
const sameTitle = (a, b) => a === b || (Math.min(a.length, b.length) >= 25 && (a.startsWith(b) || b.startsWith(a)))

// "David Anthony Bright", "D. Bright" -> "bright d"
function nameKey(name) {
  const parts = clean(name).normalize('NFKD').replace(/[^\p{L}\s.-]/gu, '').split(/[\s.]+/).filter(Boolean)
  return parts.length < 2 ? '' : `${parts.at(-1)} ${parts[0][0]}`.toLowerCase()
}
const isMe = (name) => nameKey(name) === 'jones c'

const isoDate = (d) => d?.['date-parts']?.[0]?.filter(Boolean).map((n) => String(n).padStart(2, '0')).join('-') || ''

function joinNames(names) {
  const list = names.map((n) => (isMe(n) ? 'Callum D. Jones' : n))
  return list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : list[0] || ''
}

// Crossref record -> { section, entry, names, hasOrcid }, or null if it is not a listable type.
function fromCrossref(m) {
  const names = (m.author || []).map((a) => clean(`${a.given || ''} ${a.family || ''}`)).filter(Boolean)
  const main = clean(m.title?.[0])
  const subtitle = clean(m.subtitle?.[0])
  const container = clean(m['container-title']?.[0])
  const publisher = clean(m.publisher)
  const pages = m.page ? m.page.replace(/-/g, '–') : m['article-number'] || ''
  const preprint = m.type === 'posted-content' || /rxiv/i.test(container)
  let section, type, venue
  if (preprint) {
    section = 'Preprints'
    venue = container || clean(m.institution?.[0]?.name) || publisher
  } else if (m.type === 'journal-article') {
    section = 'Journal articles'
    const volume = m.volume ? `${m.volume}${m.issue ? `(${m.issue.replace(/-/g, '–')})` : ''}` : ''
    venue = [container, volume, pages].filter(Boolean).join(', ')
  } else if (m.type === 'book-chapter') {
    section = 'Books and chapters'
    type = 'Book chapter'
    venue = `In ${container}. ${[publisher, pages].filter(Boolean).join(', ')}`
  } else if (m.type === 'book' || m.type === 'monograph' || m.type === 'edited-book') {
    // Government and institute reports are often registered as books, without an ISBN.
    const report = !m.ISBN?.length || /institute|government|department/i.test(publisher)
    section = report ? 'Reports and submissions' : 'Books and chapters'
    type = report ? 'Report' : 'Book'
    venue = publisher
  } else if (m.type === 'report') {
    section = 'Reports and submissions'
    type = 'Report'
    venue = publisher
  } else return null
  const date = isoDate(m['published-online']) || isoDate(m.issued)
  if (!main || !date || !venue) return null
  const title = subtitle && !normTitle(main).includes(normTitle(subtitle)) ? `${main}: ${subtitle}` : main
  return {
    section,
    names,
    hasOrcid: (m.author || []).some((a) => a.ORCID?.endsWith(ORCID)),
    entry: {
      ...(type ? { type } : {}),
      title,
      authors: joinNames(names),
      venue,
      year: (isoDate(m['published-print']) || date).slice(0, 4),
      url: `https://doi.org/${encodeURI(m.DOI)}`,
      date,
    },
  }
}

// arXiv DOIs are not registered with Crossref, so use the OpenAlex record.
function fromArxiv(doi, w) {
  const id = doi.replace('10.48550/arxiv.', '')
  const names = (w.authorships || []).map((a) => clean(a.author?.display_name)).filter(Boolean)
  return {
    section: 'Preprints',
    names,
    hasOrcid: false,
    entry: {
      title: clean(w.title),
      authors: joinNames(names),
      venue: `arXiv:${id}`,
      year: w.publication_date.slice(0, 4),
      url: `https://arxiv.org/abs/${id}`,
      date: w.publication_date,
    },
  }
}

const pubs = JSON.parse(await readFile(pubsFile, 'utf8'))
const review = JSON.parse(await readFile(reviewFile, 'utf8').catch(() => '{"ignored":[]}'))
const listed = pubs.papers.flatMap((s) => s.items)
const known = new Set(listed.map((e) => normDoi(e.url)))
const ignored = new Set(review.ignored.map((e) => e.id))
const titles = [...listed, ...pubs.commentary].map((e) => ({ entry: e, key: normTitle(e.title) }))

// Regular co-authors, most frequent first.
const counts = new Map()
for (const e of listed) {
  for (const n of e.authors.replace(/ et al\.$/, '').split(/, | and /)) {
    const key = nameKey(n)
    if (key && !isMe(n)) counts.set(key, { name: counts.get(key)?.name || n, count: (counts.get(key)?.count || 0) + 1 })
  }
}

// ── Collect candidates ──────────────────────────────────────────────────────
const candidates = new Map() // id -> { title, onOrcid, crossref?, openalex? }
const add = (id, info) => candidates.set(id, { ...candidates.get(id), ...info })

const orcid = await getJson(`https://pub.orcid.org/v3.0/${ORCID}/works`)
for (const g of orcid?.group || []) {
  const title = clean(g['work-summary'][0].title?.title?.value)
  const doi = g['external-ids']['external-id'].find((i) => i['external-id-type'] === 'doi')?.['external-id-value']
  add(doi ? normDoi(doi) : `title:${normTitle(title)}`, { title, onOrcid: true })
}

const openalex = await getJson(
  `https://api.openalex.org/works?filter=author.orcid:${ORCID}&per-page=200&select=doi,title,type,publication_date,authorships`,
)
for (const w of openalex?.results || []) {
  if (w.title) add(w.doi ? normDoi(w.doi) : `title:${normTitle(w.title)}`, { title: clean(w.title), openalex: w })
}

const since = new Date(Date.now() - LOOKBACK_DAYS * 864e5).toISOString().slice(0, 10)
const regulars = [...counts.values()].sort((a, b) => b.count - a.count).slice(0, 8)
for (const { name } of regulars) {
  const q = encodeURIComponent(`Callum Jones ${name}`)
  const res = await getJson(`https://api.crossref.org/works?query.author=${q}&filter=from-created-date:${since}&rows=20`)
  for (const m of res?.message?.items || []) {
    const names = (m.author || []).map((a) => `${a.given || ''} ${a.family || ''}`)
    if (names.some(isMe) && names.some((n) => !isMe(n) && counts.has(nameKey(n)))) {
      add(normDoi(m.DOI), { title: clean(m.title?.[0]), crossref: m, viaSearch: true })
    }
  }
  await sleep(1000)
}

// ── Decide ──────────────────────────────────────────────────────────────────
const added = []
const flagged = []
for (const [id, c] of candidates) {
  if (known.has(id) || ignored.has(id)) continue
  if (/^10\.\d+\/\d{13}-\d+$/.test(id) && known.has(id.replace(/-\d+$/, ''))) continue // chapter of a listed book
  const key = normTitle(c.title || '')
  const duplicates = titles.filter((t) => sameTitle(t.key, key))

  let record = null
  if (id.startsWith('10.48550/arxiv.') && c.openalex) record = fromArxiv(id, c.openalex)
  else if (id.startsWith('10.')) {
    const m = c.crossref || (await getJson(`https://api.crossref.org/works/${encodeURIComponent(id)}`))?.message
    if (m) record = fromCrossref(m)
    await sleep(200)
  }

  const preprints = pubs.papers.find((s) => s.heading === 'Preprints').items
  // The published version replaces its preprint and any "In press" entry.
  const provisional = (e) => preprints.includes(e) || e.year === 'In press'
  const supersedes = duplicates.length > 0 && duplicates.every((d) => provisional(d.entry)) && record && record.section !== 'Preprints'
  if (duplicates.length && !supersedes) continue

  const names = record?.names || []
  const shared = new Set(names.filter((n) => !isMe(n)).map(nameKey).filter((k) => counts.has(k))).size
  const fullName = names.some((n) => isMe(n) && /^callum\b/i.test(n))
  const trusted = c.onOrcid || record?.hasOrcid || (fullName && shared >= 1) || (names.some(isMe) && shared >= 2)
  if (!record || !trusted) {
    // A bare co-author search hit that fails the check is somebody else's paper, not worth raising.
    if (!c.viaSearch || c.openalex || c.onOrcid) flagged.push({ id, title: c.title })
    continue
  }

  if (supersedes) {
    const themes = [...new Set(duplicates.flatMap((d) => d.entry.themes || []))]
    if (themes.length) record.entry.themes = themes
    for (const s of pubs.papers) s.items = s.items.filter((e) => !duplicates.some((d) => d.entry === e))
  }
  const items = pubs.papers.find((s) => s.heading === record.section).items
  const at = items.findIndex((e) => Number(e.year) <= Number(record.entry.year))
  items.splice(at === -1 ? items.length : at, 0, record.entry)
  titles.push({ entry: record.entry, key: normTitle(record.entry.title) })
  known.add(id)
  added.push({ ...record.entry, section: record.section, replaced: supersedes })
}

// ── Write ───────────────────────────────────────────────────────────────────
for (const a of added) console.log(`ADDED [${a.section}] ${a.title} | ${a.authors} | ${a.venue} | ${a.date}${a.replaced ? ' (replaces preprint or in-press entry)' : ''}`)
for (const f of flagged) console.log(`CHECK ${f.id} | ${f.title}`)
console.log(`${candidates.size} candidates, ${added.length} added, ${flagged.length} to check`)

if (!dryRun) {
  if (added.length) await writeFile(pubsFile, JSON.stringify(pubs, null, 2) + '\n')
  // lastChecked changes every run on purpose: GitHub pauses schedules in repos with no commits for 60 days.
  review.lastChecked = new Date().toISOString().slice(0, 10)
  review.ignored.push(...flagged)
  await writeFile(reviewFile, JSON.stringify(review, null, 2) + '\n')
  if (option('--report') && flagged.length) {
    await writeFile(
      option('--report'),
      `These turned up in a publication search but could not be confirmed, so they were **not** added to the site. Most will be by another Callum Jones.\n\n${flagged
        .map((f) => `- ${f.title.replace(/[[\]<>@]/g, '')} ${f.id.startsWith('10.') ? `(https://doi.org/${f.id})` : ''}`)
        .join('\n')}\n\nIf one is yours, add it to \`data/publications.json\` and to your ORCID record. They will not be raised again.\n`,
    )
  }
}
