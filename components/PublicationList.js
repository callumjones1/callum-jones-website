'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import CitationPanel, { CitationCounter, openCitations, scholarUrl, updated } from '@/components/CitationPanel'
import EntryList from '@/components/EntryList'
import themes from '@/data/themes.json'

// Publications by section, with theme buttons that filter them. Themes are listed in
// data/themes.json and set on each entry's `themes` in data/publications.json.
// The chosen theme is kept in the address (?theme=manosphere) so a filtered list can be shared.
function selectTheme(id) {
  window.history.replaceState(null, '', id ? `?theme=${id}` : window.location.pathname)
}

function View({ sections, theme }) {
  const all = sections.flatMap((s) => s.items)
  const inTheme = (e, id) => !id || e.themes?.includes(id)
  const buttons = [{ id: '', label: 'All' }, ...themes]
    .map((t) => ({ ...t, count: all.filter((e) => inTheme(e, t.id)).length }))
    .filter((t) => t.count)
  const active = buttons.some((t) => t.id === theme) ? theme : ''

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 mb-12">
        <div role="group" aria-label="Filter by theme" className="flex flex-wrap gap-2">
          {buttons.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === active}
              onClick={() => selectTheme(t.id)}
              className={`type-small border px-3.5 py-1.5 cursor-pointer transition-colors ${
                t.id === active ? 'bg-ink text-white border-ink' : 'bg-white border-rule hover:border-ink'
              }`}
            >
              {t.label} <span className={t.id === active ? 'text-white/70' : 'text-muted'}>{t.count}</span>
            </button>
          ))}
        </div>
        <CitationCounter />
      </div>
      <div className="space-y-14">
        {sections
          .map((s) => ({ ...s, items: s.items.filter((e) => inTheme(e, active)) }))
          .filter((s) => s.items.length)
          .map((s) => (
            <section key={s.heading}>
              <h2 className="type-h2 mb-6">{s.heading}</h2>
              <EntryList entries={s.items} showCovers onCitations={openCitations} />
            </section>
          ))}
      </div>
    </>
  )
}

function Filtered({ sections }) {
  return <View sections={sections} theme={useSearchParams().get('theme') || ''} />
}

// The fallback is the full list, so the exported page contains every publication.
export default function PublicationList({ sections }) {
  return (
    <>
      <Suspense fallback={<View sections={sections} theme="" />}>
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
