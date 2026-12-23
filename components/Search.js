'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { assetUrl } from '@/lib/base-path'

// Search button and pop-up for the header. Results come from /search.json (lib/search-index.js).
// Every word typed must start a word in the result; matches in the title are listed first,
// as are the sections that have them.
const wordsOf = (s) => s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f‘’']/g, '').match(/[\p{L}\p{N}]+/gu) || []

function find(index, query) {
  const terms = wordsOf(query)
  if (!terms.length) return []
  const matches = (words) => terms.every((t) => words.some((w) => w.startsWith(t)))
  const hits = index.filter((e) => matches(e.all)).map((e) => ({ ...e, inTitle: matches(e.titleWords) }))
  return [...new Set(index.map((e) => e.group))]
    .map((group) => ({ group, items: hits.filter((e) => e.group === group).sort((a, b) => b.inTitle - a.inTitle) }))
    .filter((g) => g.items.length)
    .sort((a, b) => b.items[0].inTitle - a.items[0].inTitle)
}

export default function Search() {
  const dialog = useRef(null)
  const [index, setIndex] = useState(null)
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState('')

  async function open() {
    dialog.current.showModal()
    if (index) return
    try {
      const res = await fetch(assetUrl('/search.json'))
      if (!res.ok) throw new Error(res.status)
      const entries = await res.json()
      setIndex(entries.map((e) => ({ ...e, titleWords: wordsOf(e.title), all: wordsOf(`${e.title} ${e.detail} ${e.words}`) })))
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }

  const groups = index ? find(index, query) : []
  const count = groups.reduce((n, g) => n + g.items.length, 0)
  const typed = wordsOf(query).length > 0
  const status = failed
    ? 'Search could not load. Please close this and try again.'
    : typed && index ? (count ? `${count} result${count === 1 ? '' : 's'}` : `No results for “${query.trim()}”`) : ''

  return (
    <>
      <button type="button" onClick={open} aria-label="Search" title="Search" className="p-2 -m-2 cursor-pointer hover:opacity-75 transition-opacity">
        <SearchIcon className="w-6 h-6 lg:w-5 lg:h-5" />
      </button>
      <dialog
        ref={dialog}
        aria-label="Search this website"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onClose={() => setQuery('')}
        className="mx-auto mt-4 md:mt-20 w-[calc(100%-2rem)] max-w-2xl max-h-[calc(100dvh-2rem)] md:max-h-[calc(100dvh-10rem)] overflow-hidden bg-paper-soft text-text shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col max-h-[inherit]">
          <div className="flex items-center gap-3 px-5 border-b border-rule bg-white">
            <SearchIcon className="w-5 h-5 shrink-0 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search publications, projects, media…"
              aria-label="Search this website"
              autoComplete="off"
              className="flex-1 min-w-0 py-4 type-body bg-transparent outline-none"
            />
            <button type="button" onClick={() => dialog.current.close()} aria-label="Close search" className="-mr-2 p-2 cursor-pointer hover:bg-paper">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="overflow-y-auto px-5">
            <p role="status" className={`type-small text-muted ${status ? 'py-4' : ''}`}>{status}</p>
            {groups.map((g) => (
              <section key={g.group} className="mb-6">
                <h2 className="type-label text-muted mb-1">{g.group}</h2>
                <ul className="divide-y divide-rule border-y border-rule">
                  {g.items.map((e, i) => {
                    const internal = e.url.startsWith('/')
                    const Anchor = internal ? Link : 'a'
                    return (
                      <li key={i}>
                        <Anchor
                          href={e.url}
                          {...(internal ? { onClick: () => dialog.current.close() } : { target: '_blank', rel: 'noopener noreferrer' })}
                          className="group block py-3"
                        >
                          <span className="block type-small font-semibold underline-offset-4 group-hover:underline">{e.title}{!internal && ' ↗'}</span>
                          {e.detail && <span className="block text-[0.8125rem] leading-normal text-muted mt-0.5">{e.detail}</span>}
                        </Anchor>
                      </li>
                    )
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </dialog>
    </>
  )
}

function SearchIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" aria-hidden>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 21 21" />
    </svg>
  )
}
