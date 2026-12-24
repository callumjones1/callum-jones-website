'use client'

import Link from 'next/link'
import { useState } from 'react'

// Heading, theme tabs and "View all" link for the homepage's Recent research section.
// `tabs` is [{ id, label, content }], with the cards already built by RecentPublications.
export default function ThemeTabs({ title, tabs }) {
  const [active, setActive] = useState(tabs[0])
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-5">
        <h2 className="type-h2">{title}</h2>
        <Link
          href={active.id ? `/publications/research?theme=${active.id}` : '/publications/research'}
          className="type-small font-semibold underline underline-offset-4"
        >
          {active.id ? `View all: ${active.label}` : 'View all publications'}
        </Link>
      </div>
      <div role="group" aria-label="Show recent research by theme" className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={t.id === active.id}
            onClick={() => setActive(t)}
            className={`type-small border px-3.5 py-1.5 cursor-pointer transition-colors ${
              t.id === active.id ? 'bg-ink text-white border-ink' : 'bg-white border-rule hover:border-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
        <Link href="/publications/research" className="type-small border border-rule bg-white px-3.5 py-1.5 hover:border-ink transition-colors">
          All topics →
        </Link>
      </div>
      {active.content}
    </>
  )
}
