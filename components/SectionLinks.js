import Link from 'next/link'

// `newTab` opens the links in a new tab.
// Overview cards for a parent menu item (e.g. Research → Publications / Commentary).
export default function SectionLinks({ items, newTab = false }) {
  return (
    <div className={`grid sm:grid-cols-2 gap-6 ${items.length === 3 ? 'lg:grid-cols-3' : ''}`}>
      {items.map((it) => (
        <Link
          key={it.href}
          href={it.href}
          {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}
          className="group block bg-paper border border-rule p-8 hover:border-ink transition-colors"
        >
          <h2 className="type-h2 mb-2">{it.label}</h2>
          {it.description && <p className="type-body text-muted mb-4">{it.description}</p>}
          <span className="type-small font-semibold group-hover:underline underline-offset-4">{newTab ? 'Open in new tab ↗' : 'View →'}</span>
        </Link>
      ))}
    </div>
  )
}
