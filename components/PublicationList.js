'use client'

import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import CitationPanel, { CitationCounter, scholarUrl, updated } from '@/components/CitationPanel'
import EntryList from '@/components/EntryList'
import { findTheme, inTheme, mainThemes, subthemesOf } from '@/lib/themes'

// Publications by section, with a list of themes that filters them (subthemes open under their
// theme; the whole list is a dropdown on small screens) and a choice of sort order. Themes are listed in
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

function ThemeButton({ theme, active, sub = false }) {
  const on = theme.id === active
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => updateAddress({ theme: theme.id })}
      className={`flex flex-1 items-baseline justify-between gap-3 pr-2 text-left cursor-pointer transition-colors ${
        sub ? 'pl-8 py-1.5 text-[0.875rem]' : 'pl-4 py-2.5 type-small font-semibold'
      } ${on ? 'bg-ink text-white' : 'hover:bg-paper'}`}
    >
      {theme.label} <span className={`font-normal ${on ? 'text-white/70' : 'text-muted'}`}>{theme.count}</span>
    </button>
  )
}

// A theme and its subthemes. They open when the theme or one of them is chosen, or with the arrow.
function Topic({ topic, active }) {
  const chosen = topic.id === active || topic.subthemes.some((t) => t.id === active)
  // The arrow's choice lasts until another topic is chosen.
  const [toggled, setToggled] = useState(null)
  const open = toggled?.active === active ? toggled.open : chosen
  const on = topic.id === active
  const listId = `subthemes-${topic.id}`
  return (
    <li>
      <div className="flex">
        <ThemeButton theme={topic} active={active} />
        {topic.subthemes.length > 0 ? (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={listId}
            aria-label={`Subtopics of ${topic.label}`}
            onClick={() => setToggled({ active, open: !open })}
            className={`w-10 shrink-0 flex items-center justify-center cursor-pointer transition-colors ${on ? 'bg-ink text-white' : 'hover:bg-paper'}`}
          >
            <svg viewBox="0 0 12 12" aria-hidden="true" className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`}>
              <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        ) : <span aria-hidden="true" className={`w-10 shrink-0 ${on ? 'bg-ink' : ''}`} />}
      </div>
      {topic.subthemes.length > 0 && (
        <ul id={listId} hidden={!open} className="pb-2">
          {topic.subthemes.map((t) => (
            <li key={t.id} className="flex">
              <ThemeButton theme={t} active={active} sub />
              <span aria-hidden="true" className={`w-10 shrink-0 ${t.id === active ? 'bg-ink' : ''}`} />
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

function View({ sections, theme, sort, reverse }) {
  const all = sections.flatMap((s) => s.items)
  const active = findTheme(theme)?.id ?? ''
  const withCounts = (list) => list.map((t) => ({ ...t, count: all.filter((e) => inTheme(e, t.id)).length })).filter((t) => t.count)
  const topics = [{ id: '', label: 'All topics' }, ...mainThemes].flatMap((t) => withCounts([t])).map((t) => ({ ...t, subthemes: t.id ? withCounts(subthemesOf(t.id)) : [] }))
  const shown = all.filter((e) => inTheme(e, active)).length
  const parent = findTheme(findTheme(active)?.parent)
  const order = SORTS.find((o) => o.id === sort) || SORTS[0]
  const arrange = (items) => {
    const sorted = items.filter((e) => inTheme(e, active)).sort(order.compare)
    return reverse ? sorted.reverse() : sorted
  }

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[17.5rem_minmax(0,1fr)] items-start">
      <aside className="space-y-6">
        <CitationCounter />
        <div className="lg:hidden">
          <label htmlFor="topic" className="type-label text-muted block mb-2">Topic</label>
          <select
            id="topic"
            value={active}
            onChange={(e) => updateAddress({ theme: e.target.value })}
            className="w-full max-w-sm border border-rule bg-white px-3 py-2.5 text-base"
          >
            {topics.flatMap((t) => [t, ...t.subthemes]).map((t) => (
              <option key={t.id} value={t.id}>{t.parent && '\u00a0\u00a0\u00a0– '}{t.label} ({t.count})</option>
            ))}
          </select>
        </div>
        <div className="hidden lg:block bg-white border border-rule">
          <h2 className="type-label text-muted px-4 pt-4 pb-3">Topics</h2>
          <ul role="group" aria-label="Filter by theme" className="border-t border-rule divide-y divide-rule">
            {topics.map((t) => <Topic key={t.id} topic={t} active={active} />)}
          </ul>
        </div>
      </aside>
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 mb-10">
          <p role="status" className="type-body">
            {active ? <><span className="font-semibold">{parent && `${parent.label}: `}{findTheme(active).label}</span> · </> : ''}
            {shown} publication{shown === 1 ? '' : 's'}
          </p>
          <div role="group" aria-label="Sort publications" className="flex flex-wrap items-center gap-x-5 gap-y-2 type-small">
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
      </div>
    </div>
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
