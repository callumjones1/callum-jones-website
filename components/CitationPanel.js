'use client'

import citations from '@/data/citations.json'
import site from '@/data/site.json'

// Pop-up with the citation figures from Callum's Google Scholar profile (data/citations.json).
// Scholar does not allow its own page to be embedded, so this shows the same figures and links to it.
// Open it with openCitations(); the X, Escape and a click outside all close it.
export const scholarUrl = site.links.find((l) => l.icon === 'scholar').url
export const updated = new Date(citations.updated).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const { totals, years, sinceYear } = citations
const max = Math.max(...years.map((y) => y.count))
const currentYear = Number(citations.updated.slice(0, 4))
const format = (n) => n.toLocaleString('en-AU')

const PANEL_ID = 'citation-panel'
const openCitations = () => document.getElementById(PANEL_ID).showModal()

// Citations per year. `compact` is the small version for the counter.
function YearBars({ compact = false }) {
  const text = compact ? 'text-xs' : 'type-small'
  return (
    <ol className="flex">
      {years.map((y) => (
        <li key={y.year} className="flex-1 flex flex-col items-center">
          <div className={`${compact ? 'h-20' : 'h-44'} w-full flex flex-col items-center justify-end`}>
            <span className={`order-1 ${text} font-semibold`}>{format(y.count)}</span>
            <span
              className={`order-2 w-3/5 max-w-10 rounded-t bg-ink`}
              style={{ height: `${(y.count / max) * (compact ? 75 : 80)}%` }}
              aria-hidden
            />
          </div>
          <span className={`${text} text-muted ${compact ? 'pt-1' : 'py-1.5'} border-t border-rule w-full text-center`}>{y.year}</span>
        </li>
      ))}
    </ol>
  )
}

// Counter shown beside the theme filters. Opens the pop-up.
export function CitationCounter() {
  return (
    <div className="relative w-full max-w-sm lg:w-80 shrink-0 bg-white border border-rule p-4 hover:border-ink transition-colors">
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 mb-1">
        <button type="button" onClick={openCitations} className="type-small font-semibold whitespace-nowrap cursor-pointer after:absolute after:inset-0">
          Cited by {format(totals.citations.all)}
        </button>
        <span className="text-xs text-muted whitespace-nowrap">h-index {totals.hIndex.all} · i10-index {totals.i10Index.all}</span>
      </p>
      <YearBars compact />
    </div>
  )
}

export default function CitationPanel({ papers }) {
  const top = papers.filter((e) => e.citations).sort((a, b) => b.citations.count - a.citations.count).slice(0, 5)
  return (
    <dialog
      id={PANEL_ID}
      aria-labelledby="citation-panel-title"
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto bg-paper-soft text-text shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <h2 id="citation-panel-title" className="type-h2">Citations</h2>
          <form method="dialog">
            <button aria-label="Close" className="-mr-2 -mt-1 p-2 cursor-pointer hover:bg-paper">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </form>
        </div>

        <dl className="grid grid-cols-3 border-y border-rule divide-x divide-rule mb-8">
          {[['Citations', totals.citations], ['h-index', totals.hIndex], ['i10-index', totals.i10Index]].map(([label, t]) => (
            <div key={label} className="py-4 px-3 md:px-5 first:pl-0">
              <dt className="type-small text-muted">{label}</dt>
              <dd className="type-h2">{format(t.all)}</dd>
              <dd className="type-small text-muted">{format(t.recent)} since {sinceYear}</dd>
            </div>
          ))}
        </dl>

        <h3 className="type-h3 mb-3">Citations per year</h3>
        <YearBars />
        {years.at(-1).year === currentYear && <p className="type-small text-muted mt-2">{currentYear} is the year to date.</p>}

        <h3 className="type-h3 mt-8 mb-3">Most cited</h3>
        <ol className="divide-y divide-rule border-y border-rule">
          {top.map((e) => (
            <li key={e.title} className="flex justify-between gap-6 py-3 type-small">
              <a href={e.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{e.title}</a>
              <a href={e.citations.url} target="_blank" rel="noopener noreferrer" aria-label={`Cited by ${e.citations.count}, on Google Scholar`} className="font-semibold underline underline-offset-4">{format(e.citations.count)}</a>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 mt-8">
          <a href={scholarUrl} target="_blank" rel="noopener noreferrer" className="type-small bg-ink text-white px-5 py-3 hover:bg-ink-soft">View on Google Scholar ↗</a>
          <p className="type-small text-muted">Updated {updated}</p>
        </div>
      </div>
    </dialog>
  )
}
