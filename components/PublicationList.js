'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import CitationPanel, { CitationCounter, scholarUrl, updated } from '@/components/CitationPanel'
import EntryList from '@/components/EntryList'
import { findTheme, inTheme, mainThemes, subthemesOf } from '@/lib/themes'

// Publications by section, with theme buttons that filter them (choosing a theme shows its
// subthemes in a second row) and a choice of sort order. Themes are listed in
// data/themes.json and set on each entry's `themes` in data/publications.json.
// The theme and sort order are kept in the address (?theme=manosphere&sort=year) so a view can be shared.
function updateAddress(changes) {
  const params = new URLSearchParams(window.location.search)
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value)
    else params.delete(key)
  }
  window.history.replaceState(null, '', params.size ? `?${params}` : window.location.pathname)
}

// Sorting is within each section. Entries are stored newest first, so sorting by year keeps their order.
// The first option is the default. `arrows` are the normal and reversed directions.
const SORTS = [
  { id: 'citations', label: 'Citations', arrows: ['↓', '↑'], names: ['most first', 'fewest first'], compare: (a, b) => (b.citations?.count || 0) - (a.citations?.count || 0) },
  { id: 'year', label: 'Year', arrows: ['↓', '↑'], names: ['newest first', 'oldest first'], compare: () => 0 },
  { id: 'title', label: 'Title', arrows: ['↑', '↓'], names: ['A to Z', 'Z to A'], compare: (a, b) => a.title.localeCompare(b.title, 'en', { ignorePunctuation: true }) },
]

// `clearTo` is the theme to go back to when a chosen subtheme is clicked again.
function ThemeButton({ theme, on, clearTo }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => updateAddress({ theme: on && clearTo ? clearTo : theme.id })}
      className={`type-small border px-3.5 py-1.5 cursor-pointer transition-colors ${
        on ? 'bg-ink text-white border-ink' : 'bg-white border-rule hover:border-ink'
      }`}
    >
      {theme.label} <span className={on ? 'text-white/70' : 'text-muted'}>{theme.count}</span>
    </button>
  )
}

function View({ sections, theme, sort, reverse }) {
  const all = sections.flatMap((s) => s.items)
  const active = findTheme(theme)?.id ?? ''
  const main = findTheme(active)?.parent ?? active
  const withCounts = (list) => list.map((t) => ({ ...t, count: all.filter((e) => inTheme(e, t.id)).length })).filter((t) => t.count)
  const subthemes = main ? withCounts(subthemesOf(main)) : []
  const order = SORTS.find((o) => o.id === sort) || SORTS[0]
  const arrange = (items) => {
    const sorted = items.filter((e) => inTheme(e, active)).sort(order.compare)
    return reverse ? sorted.reverse() : sorted
  }

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 mb-12">
        <div>
          <div role="group" aria-label="Filter by theme" className="flex flex-wrap gap-2">
            {withCounts([{ id: '', label: 'All' }, ...mainThemes]).map((t) => <ThemeButton key={t.id} theme={t} on={t.id === main} />)}
          </div>
          {subthemes.length > 0 && (
            <div role="group" aria-label={`Subthemes of ${findTheme(main).label}`} className="flex flex-wrap gap-2 mt-3 pl-4 border-l-2 border-ink">
              {subthemes.map((t) => <ThemeButton key={t.id} theme={t} on={t.id === active} clearTo={main} />)}
            </div>
          )}
          <div role="group" aria-label="Sort publications" className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 type-small">
            <span className="text-muted">Sort by</span>
            {SORTS.map((o) => {
              const on = o === order
              return (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={on}
                  aria-label={on ? `${o.label}, ${o.names[reverse ? 1 : 0]}. Click to reverse` : o.label}
                  onClick={() => updateAddress({ sort: o === SORTS[0] ? '' : o.id, order: on && !reverse ? 'reverse' : '' })}
                  className={`cursor-pointer underline-offset-4 ${on ? 'font-semibold underline' : 'hover:underline'}`}
                >
                  {o.label}{on && ` ${o.arrows[reverse ? 1 : 0]}`}
                </button>
              )
            })}
          </div>
        </div>
        <CitationCounter />
      </div>
      <div className="space-y-14">
        {sections
          .map((s) => ({ ...s, items: arrange(s.items) }))
          .filter((s) => s.items.length)
          .map((s) => (
            <section key={s.heading}>
              <h2 className="type-h2 mb-6">{s.heading}</h2>
              <EntryList entries={s.items} showCovers />
            </section>
          ))}
      </div>
    </>
  )
}

function Filtered({ sections }) {
  const params = useSearchParams()
  return <View sections={sections} theme={params.get('theme')} sort={params.get('sort')} reverse={params.get('order') === 'reverse'} />
}

// The fallback is the full list, so the exported page contains every publication.
export default function PublicationList({ sections }) {
  return (
    <>
      <Suspense fallback={<View sections={sections} />}>
        <Filtered sections={sections} />
      </Suspense>
      <p className="type-small text-muted mt-10">
        Citation counts from{' '}
        <a href={scholarUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">Google Scholar</a>, updated {updated}.
      </p>
      <CitationPanel papers={sections.flatMap((s) => s.items)} />
    </>
  )
}
