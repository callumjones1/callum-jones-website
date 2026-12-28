'use client'

import { Suspense, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import CitationPanel, { CitationCounter, scholarUrl, updated } from '@/components/CitationPanel'
import EntryList from '@/components/EntryList'
import { findTheme, inTheme, mainThemes, subthemesOf } from '@/lib/themes'

// Publications by section, with a list of themes that filters them (subthemes open under their
// theme; on small screens the list is a menu, TopicMenu) and a choice of sort order. Themes are listed in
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

function ThemeButton({ theme, active, sub = false, open, onClick = () => updateAddress({ theme: theme.id }) }) {
  const on = theme.id === active
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-expanded={open}
      onClick={onClick}
      className={`group flex w-full items-baseline gap-2 -ml-px border-l-2 py-1.5 text-left cursor-pointer transition-colors ${
        sub ? 'pl-8 text-[0.875rem]' : 'pl-4 type-small'
      } ${on ? 'border-ink font-semibold' : 'border-transparent hover:border-muted'}`}
    >
      <span className="group-hover:underline underline-offset-4">{theme.label}</span>
      {open !== undefined && (
        <Chevron open={open} className="w-2.5 h-2.5 self-center text-muted" />
      )}
      <span className="ml-auto text-xs font-normal text-muted tabular-nums">{theme.count}</span>
    </button>
  )
}

// A theme, with its subthemes shown while it or one of them is chosen. Clicking the chosen theme
// again folds its subthemes away (or back out) without changing the filter.
function Topic({ topic, active }) {
  const { subthemes } = topic
  const [folded, setFolded] = useState(false)
  const chosen = topic.id === active
  const open = (chosen && !folded) || subthemes.some((t) => t.id === active)
  const choose = () => {
    setFolded(chosen && !folded)
    if (!chosen) updateAddress({ theme: topic.id })
  }
  return (
    <li>
      <ThemeButton theme={topic} active={active} open={subthemes.length ? open : undefined} onClick={choose} />
      {open && subthemes.length > 0 && (
        <ul className="pb-1">
          {subthemes.map((t) => <li key={t.id}><ThemeButton theme={t} active={active} sub /></li>)}
        </ul>
      )}
    </li>
  )
}

function Chevron({ open, className }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''} ${className}`}>
      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

// `arrow` rows leave room for the arrow button; the others pad to match, so the counts line up.
function MenuRow({ theme, active, sub = false, arrow = false, onChoose }) {
  const on = theme.id === active
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChoose(theme.id)}
      className={`flex min-w-0 flex-1 items-center justify-between gap-3 py-3 text-left cursor-pointer ${
        sub ? 'pl-8 type-small' : 'pl-4 text-base'
      } ${arrow ? 'pr-4' : 'pr-16'} ${on ? 'bg-ink text-white font-semibold' : ''}`}
    >
      <span>{theme.label}</span>
      <span className={`text-xs font-normal tabular-nums ${on ? 'text-white/75' : 'text-muted'}`}>{theme.count}</span>
    </button>
  )
}

// The topic list on small screens. Choosing a topic closes the menu; the arrow beside a topic
// shows its subthemes without choosing it.
function TopicMenu({ topics, active }) {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(null)
  const trigger = useRef(null)
  const current = topics.flatMap((t) => [t, ...t.subthemes]).find((t) => t.id === active)
  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }
  const choose = (id) => {
    updateAddress({ theme: id })
    close()
  }
  const toggle = () => {
    setExpanded(current?.parent ?? null)
    setOpen(!open)
  }
  return (
    <div className="lg:hidden" onKeyDown={(e) => e.key === 'Escape' && open && close()}>
      <h2 className="type-label text-muted mb-2">Topic</h2>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="topic-menu"
        onClick={toggle}
        className="flex w-full items-center justify-between gap-3 border border-ink bg-white px-4 py-3 text-left text-base font-semibold cursor-pointer"
      >
        <span>{current?.label ?? 'All topics'}</span>
        <Chevron open={open} className="w-4 h-4" />
      </button>
      <ul id="topic-menu" hidden={!open} className="border border-t-0 border-ink bg-white divide-y divide-rule/60">
        {topics.map((t) => {
          const showing = expanded === t.id
          return (
            <li key={t.id}>
              <div className="flex">
                <MenuRow theme={t} active={active} arrow={t.subthemes.length > 0} onChoose={choose} />
                {t.subthemes.length > 0 && (
                  <button
                    type="button"
                    aria-expanded={showing}
                    aria-label={`${t.label}: subtopics`}
                    onClick={() => setExpanded(showing ? null : t.id)}
                    className="flex w-12 shrink-0 items-center justify-center border-l border-rule/60 cursor-pointer"
                  >
                    <Chevron open={showing} className="w-4 h-4" />
                  </button>
                )}
              </div>
              {showing && (
                <ul className="bg-paper-soft border-t border-rule/60">
                  {t.subthemes.map((s) => <li key={s.id} className="flex"><MenuRow theme={s} active={active} sub onChoose={choose} /></li>)}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </div>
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
      <aside className="flex flex-col gap-8">
        <CitationCounter />
        <TopicMenu topics={topics} active={active} />
        <div className="hidden lg:block">
          <h2 className="type-label text-muted mb-3">Topics</h2>
          <ul role="group" aria-label="Filter by theme" className="border-l border-rule">
            {topics.map((t) => <Topic key={t.id} topic={t} active={active} />)}
          </ul>
        </div>
      </aside>
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 mb-10">
          <p role="status" className="type-body">
            {active && <span className="hidden lg:inline"><span className="font-semibold">{parent && `${parent.label}: `}{findTheme(active).label}</span> · </span>}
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
